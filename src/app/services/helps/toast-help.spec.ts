import { TestBed } from '@angular/core/testing';

import { ToastHelp } from './toast-help';

describe('ToastHelp', () => {
	let service: ToastHelp;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(ToastHelp);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
