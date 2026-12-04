import { Injectable } from '@angular/core';
import { Network, ConnectionStatus } from '@capacitor/network';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  public connectionStatus$ = new BehaviorSubject<ConnectionStatus>({
    connected: navigator.onLine,
    connectionType: navigator.onLine ? 'wifi' : 'none'
  });

  constructor() {
    this.iniciarDetector();
  }

  async iniciarDetector() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.actualizarEstado(true);
      });

      window.addEventListener('offline', () => {
        this.actualizarEstado(false);
      });
    }

    const status = await Network.getStatus();

    if (status.connected !== navigator.onLine) {
      this.actualizarEstado(navigator.onLine);
    }

    await Network.addListener('networkStatusChange', (status) => {
      this.connectionStatus$.next(status);
    });
  }

  private actualizarEstado(conectado: boolean) {
    this.connectionStatus$.next({
      connected: conectado,
      connectionType: conectado ? 'wifi' : 'none'
    });
  }

  async getStatus(): Promise<ConnectionStatus> {
    if (typeof navigator !== 'undefined') {
      const conectado = navigator.onLine;

      const status: ConnectionStatus = {
        connected: conectado,
        connectionType: conectado ? 'wifi' : 'none'
      };

      this.connectionStatus$.next(status);
      return status;
    }

    return await Network.getStatus();
  }

  async startNetworkListener() {
    await this.iniciarDetector();
  }
}