import { Injectable } from '@nestjs/common';
import { TicketmasterClient } from './ticketmaster/ticketmaster.client.js';

@Injectable()
export class AppService {
  constructor(private readonly client: TicketmasterClient) {}

  async getHello(): Promise<string> {
    const response = await this.client.searchEvents('Lagum');
    const events = response._embedded?.events ?? [];
    return events.map((event) => event.name).join(' | ');
  }
}