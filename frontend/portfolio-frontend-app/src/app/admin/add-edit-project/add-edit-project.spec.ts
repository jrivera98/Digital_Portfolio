import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { vi } from 'vitest';
import { Api } from '../../services/api';
import { AddEditProject } from './add-edit-project';

describe('AddEditProject', () => {
  let component: AddEditProject;
  let fixture: ComponentFixture<AddEditProject>;
  let api: any;
  let route: Subject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    route = new Subject();
    api = { uploadFiles: vi.fn(), addProject: vi.fn(() => of({})), editProjectInfo: vi.fn(() => of({})), getProjectById: vi.fn(), deleteFile: vi.fn(() => of({})) };
    await TestBed.configureTestingModule({
      imports: [AddEditProject],
      providers: [
        { provide: Api, useValue: api },
        { provide: ActivatedRoute, useValue: { paramMap: route } },
        { provide: Router, useValue: { navigate: vi.fn(() => Promise.resolve(true)) } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AddEditProject);
    component = fixture.componentInstance;
    fixture.detectChanges();
    route.next(convertToParamMap({ action: 'add' }));
    component.projectModel.update(project => ({ ...project, name: 'Example', category: 'Web', workFor: 'Personal', role: 'Developer', start: '2026', end: 'Present', shortDescription: 'Tagline', longDescription: 'Overview', problemStatment: 'Problem' }));
  });

  function select(id: string, files: File[]) {
    const input = fixture.nativeElement.querySelector(`#${id}`) as HTMLInputElement;
    Object.defineProperty(input, 'files', { value: files, configurable: true });
    input.dispatchEvent(new Event('change'));
  }

  function submit() {
    return component.submitProject({ preventDefault() {}, target: fixture.nativeElement.querySelector('form') } as unknown as Event);
  }

  it('saves single files and a multi-image gallery even with identical filenames', async () => {
    const image = () => new File(['image'], 'same name.png', { type: 'image/png' });
    select('mainProjectImgName', [image()]);
    select('projectVideoName', [new File(['video'], 'demo.webm', { type: 'video/webm' })]);
    select('sysFlowImgName', [image()]);
    select('galleryImages', [image(), image()]);
    component.projectForm.sectionTitles.problemStatment().value.set('Why I built it');
    api.uploadFiles.mockReturnValue(of(Array.from({ length: 5 }, (_, i) => ({ id: `res${i}`, fileUrl: `/images/${i}.png` }))));
    await submit();
    const multipart = api.uploadFiles.mock.calls[0][0] as FormData;
    expect(multipart.getAll('files')).toHaveLength(5);
    const saved = api.addProject.mock.calls[0][0];
    expect(saved.imageFileInfo.id).toBe('res0');
    expect(saved.videoFileInfo.id).toBe('res1');
    expect(saved.sysFlowDiagramFileInfo.id).toBe('res2');
    expect(saved.galleryImagesInfo.map((image: { id: string }) => image.id)).toEqual(['res3', 'res4']);
    expect(saved.sectionTitles.problemStatment).toBe('Why I built it');
  });

  it('appends a gallery image while preserving existing media and default headings on edit', async () => {
    api.getProjectById.mockReturnValue(of({ ...component.projectModel(), id: 'existing', sectionTitles: undefined, galleryImagesInfo: [{ id: 'old', path: '/images/old.png' }], imageFileInfo: { id: 'main', path: '/images/main.png' } }));
    route.next(convertToParamMap({ action: 'edit', id: 'existing' }));
    select('galleryImages', [new File(['image'], 'new.png', { type: 'image/png' })]);
    api.uploadFiles.mockReturnValue(of([{ id: 'new', fileUrl: '/images/new.png' }]));
    await submit();
    const saved = api.editProjectInfo.mock.calls[0][1];
    expect(saved.imageFileInfo.id).toBe('main');
    expect(saved.galleryImagesInfo.map((image: { id: string }) => image.id)).toEqual(['old', 'new']);
    expect(saved.sectionTitles.responsibilities).toBe('My Role');
  });

  it('does not upload an invalid form or save after an upload failure', async () => {
    select('galleryImages', [new File(['image'], 'new.png', { type: 'image/png' })]);
    component.projectForm.name().value.set('');
    await submit();
    expect(api.uploadFiles).not.toHaveBeenCalled();
    expect(component.projectForm.name().touched()).toBe(true);
    component.projectForm.name().value.set('Example');
    api.uploadFiles.mockReturnValue(throwError(() => ({ error: { message: 'Upload rejected' } })));
    await submit();
    expect(api.addProject).not.toHaveBeenCalled();
    expect(component.saveError()).toBe('Upload rejected');
    expect(component.galleryFiles()).toHaveLength(1);
    expect(component.isSaving()).toBe(false);
  });

  it('rolls back uploaded files after a failed save and safely reuploads on retry', async () => {
    select('galleryImages', [new File(['image'], 'new.png', { type: 'image/png' })]);
    api.uploadFiles.mockReturnValue(of([{ id: 'new', fileUrl: '/images/new.png' }]));
    api.addProject.mockReturnValueOnce(throwError(() => new Error('Save failed')));
    await submit();
    await submit();
    expect(api.uploadFiles).toHaveBeenCalledTimes(2);
    expect(api.addProject).toHaveBeenCalledTimes(2);
    expect(api.deleteFile).toHaveBeenCalledWith('new');
    expect(component.projectModel().galleryImagesInfo).toHaveLength(1);
  });

  it('deletes detached saved resources only after the edited project saves', async () => {
    api.getProjectById.mockReturnValue(of({
      ...component.projectModel(),
      id: 'existing',
      imageFileInfo: { id: 'old-main', path: '/images/main.png' },
      galleryImagesInfo: [{ id: 'old-gallery', path: '/images/gallery.png' }],
    }));
    route.next(convertToParamMap({ action: 'edit', id: 'existing' }));
    component.removeSavedFile('imageFileInfo');
    component.removeGalleryImage(0);

    await submit();

    expect(api.editProjectInfo).toHaveBeenCalledTimes(1);
    expect(api.deleteFile).toHaveBeenCalledWith('old-main');
    expect(api.deleteFile).toHaveBeenCalledWith('old-gallery');
  });

  it('removes saved and pending gallery entries independently', () => {
    component.projectModel.update(project => ({ ...project, galleryImagesInfo: [{ id: 'old', path: '/images/old.png' }] }));
    select('galleryImages', [new File(['one'], 'one.png', { type: 'image/png' }), new File(['two'], 'two.png', { type: 'image/png' })]);
    component.removePendingGalleryImage(0);
    component.removeGalleryImage(0);
    expect(component.galleryFiles().map(file => file.name)).toEqual(['two.png']);
    expect(component.projectModel().galleryImagesInfo).toEqual([]);
  });
});
