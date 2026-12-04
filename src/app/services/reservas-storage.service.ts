import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { NetworkService } from './network.service';

@Injectable({
  providedIn: 'root'
})
export class ReservasStorageService {

  private storageReady = false;

  constructor(
    private storage: Storage,
    private networkService: NetworkService
  ) {
    this.networkService.connectionStatus$.subscribe(status => {
      if (status.connected) {
        this.sincronizarReservas();
      }
    });
  }

  async iniciar() {
    if (!this.storageReady) {
      await this.storage.create();
      this.storageReady = true;

      const reservasActuales = await this.storage.get('misReservas');
      const reservasAnteriores = localStorage.getItem('misReservas');

      if (reservasActuales === null && reservasAnteriores) {
        await this.storage.set('misReservas', JSON.parse(reservasAnteriores));
      }
    }
  }

  async obtenerReservas() {
    await this.iniciar();
    return await this.storage.get('misReservas') || [];
  }

  async guardarReserva(reserva: any) {
    await this.iniciar();

    const reservas = await this.obtenerReservas();
    const estadoRed = await this.networkService.getStatus();

    reserva.sincronizada = estadoRed.connected;

    reservas.push(reserva);

    await this.storage.set('misReservas', reservas);
    await this.storage.set('reservasPendientes',
      reservas.filter((r: any) => !r.sincronizada)
    );

    return estadoRed.connected;
  }

  async eliminarReserva(indice: number) {
    await this.iniciar();

    const reservas = await this.obtenerReservas();
    reservas.splice(indice, 1);

    await this.storage.set('misReservas', reservas);
    await this.storage.set('reservasPendientes',
      reservas.filter((r: any) => !r.sincronizada)
    );
  }

  async sincronizarReservas() {
    await this.iniciar();

    const reservas = await this.obtenerReservas();
    const pendientes = reservas.filter((r: any) => !r.sincronizada);

    if (pendientes.length > 0) {
      const reservasActualizadas = reservas.map((r: any) => ({
        ...r,
        sincronizada: true
      }));

      await this.storage.set('misReservas', reservasActualizadas);
      await this.storage.set('reservasPendientes', []);
    }
  }

}
