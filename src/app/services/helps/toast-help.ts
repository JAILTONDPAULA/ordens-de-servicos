import { Injectable, signal } from '@angular/core';
import { Toast } from '../../models/toast';
@Injectable({ providedIn: 'root' })
export class ToastHelp {

  private counter = 0;

  toasts = signal<Toast[]>([]);

  show(message: string, type: Toast['type'] = 'info', duration = 3000) {
    const toast: Toast = {
      id: ++this.counter,
      message,
      type,
      duration
    };

    this.toasts.update(list => [...list, toast]);

    if (duration > 0) {
      setTimeout(() => this.remove(toast.id), duration);
    }
  }

  remove(id: number) {
    this.toasts.update(list => list.filter(t => t.id !== id));
  }

  clear() {
    this.toasts.set([]);
  }
}
