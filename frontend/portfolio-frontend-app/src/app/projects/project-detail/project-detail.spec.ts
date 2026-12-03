import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Api } from '../../services/api';
import { Project } from '../../models/project.model';
import { ProjectDetail } from './project-detail';

describe('ProjectDetail', () => {
  it('renders custom headings and media, displays the gallery beside a live demo, and wraps navigation', async () => {
    const project = {
      id: 'example', name: 'Example', category: 'Web', liveDemoPath: 'demo',
      sectionTitles: { problemStatment: 'Why this exists', responsibilities: 'My contribution', features: 'Highlights', challenges: 'Lessons', decisions: 'Tradeoffs', logUpdates: 'Progress', futureUpdates: 'Next steps' },
      responsibilities: ['Built it'], skills: ['Angular'], features: ['Gallery'], challenges: [], decisions: [], codeSnippets: [], logUpdates: [], futureUpdates: [],
      imageFileInfo: { id: '', path: '/images/main.png' }, videoFileInfo: { id: '', path: '/videos/demo.mp4' }, sysFlowDiagramFileInfo: { id: '', path: '/images/diagram.png' },
      galleryImagesInfo: [0, 1, 2].map(i => ({ id: `${i}`, path: `/images/gallery${i}.png` })),
    } as unknown as Project;
    await TestBed.configureTestingModule({
      imports: [ProjectDetail],
      providers: [provideRouter([]), { provide: Api, useValue: { getProjectById: () => of(project) } }, { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id: 'example' })), fragment: of(null) } }],
    }).compileComponents();
    const fixture = TestBed.createComponent(ProjectDetail);
    fixture.detectChanges();
    const headings = Array.from(fixture.nativeElement.querySelectorAll('h4') as NodeListOf<HTMLElement>).map(node => node.textContent?.trim());
    expect(headings).toEqual(expect.arrayContaining([...Object.values(project.sectionTitles!), 'Tech Stack']));
    expect(fixture.nativeElement.querySelectorAll('.gallery-img')).toHaveLength(3);
    expect(fixture.nativeElement.querySelector('.gallery-img').src).toBe('http://localhost:8082/images/gallery0.png');
    expect(fixture.nativeElement.querySelector('video').src).toBe('http://localhost:8082/videos/demo.mp4');
    expect(fixture.nativeElement.querySelector('.project-architecture-img').src).toBe('http://localhost:8082/images/diagram.png');
    const component = fixture.componentInstance;
    component.previousGalleryImage();
    expect(component.getGalleryCardClass(2)).toBe('gallery-card-active');
    component.nextGalleryImage();
    expect(component.getGalleryCardClass(0)).toBe('gallery-card-active');
  });
});
