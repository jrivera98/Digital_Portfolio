import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Api } from './api';

describe('Api', () => {
  let service: Api;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(Api);
  });

  it('sends a single multipart body with all selected files', () => {
    const data = new FormData();
    data.append('files', new File(['one'], 'one.png', { type: 'image/png' }));
    data.append('files', new File(['two'], 'two.png', { type: 'image/png' }));
    service.uploadFiles(data).subscribe();
    const http = TestBed.inject(HttpTestingController);
    const request = http.expectOne('http://localhost:8082/api/files/upload/file-List');
    expect(request.request.body).toBe(data);
    expect(request.request.body.getAll('files')).toHaveLength(2);
    expect(request.request.headers.has('Content-Type')).toBe(false);
    request.flush([]);
    http.verify();
  });
});
