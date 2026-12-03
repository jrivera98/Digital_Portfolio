import { Project, projectSectionTitles } from './project.model';
import { normalizeProject, projectMediaUrl } from './project-media';

describe('Project compatibility', () => {
  it('preserves legacy paths and supplies default headings', () => {
    const project = normalizeProject({ imageUrl: 'assets/main.png', videoURL: '/videos/demo.mp4', sysFlowDiagramPath: 'assets/diagram.png', galleryImages: ['assets/one.png', 'assets/two.png'] } as unknown as Project);
    expect(project.imageFileInfo.path).toBe('assets/main.png');
    expect(project.galleryImagesInfo.map(image => image.path)).toEqual(['assets/one.png', 'assets/two.png']);
    expect(projectSectionTitles(project).problemStatment).toBe('Issue this fixes');
    expect(projectMediaUrl(project.videoFileInfo.path)).toBe('http://localhost:8082/videos/demo.mp4');
    expect(projectMediaUrl('assets/main.png')).toBe('assets/main.png');
  });

  it('keeps deliberate removals instead of restoring legacy media', () => {
    const project = normalizeProject({ imageUrl: 'assets/main.png', imageFileInfo: { id: '', path: '' }, galleryImages: ['assets/one.png'], galleryImagesInfo: [] } as unknown as Project);
    expect(project.imageFileInfo.path).toBe('');
    expect(project.galleryImagesInfo).toEqual([]);
  });
});
