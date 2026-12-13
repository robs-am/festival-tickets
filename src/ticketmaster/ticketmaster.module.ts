import { Module } from '@nestjs/common';
import { TicketmasterClient } from './ticketmaster.client.js';

@Module({
  providers: [TicketmasterClient],
  exports: [TicketmasterClient],
})
export class TicketmasterModule {}