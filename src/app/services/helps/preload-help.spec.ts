import { TestBed } from '@angular/core/testing';

import { PreloadHelp } from './preload-help';

describe('PreloadHelp', () => {
	let service: PreloadHelp;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(PreloadHelp);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
