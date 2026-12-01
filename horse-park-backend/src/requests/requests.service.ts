import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateRequestDto } from './dto/update-request.dto.js';
import { CreateRequestDto } from './dto/create-request.dto.js';

@Injectable()
export class RequestsService {
  constructor(private readonly prisma: PrismaService) {}
  findAll() {
    return this.prisma.request.findMany({
      include: { service: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: CreateRequestDto) {
    if (dto.serviceId) {
      const service = await this.prisma.service.findUnique({
        where: { id: dto.serviceId },
      });
      if (!service) {
        throw new NotFoundException(
          `Service with ID ${dto.serviceId} not found`,
        );
      }
    }
    return this.prisma.request.create({
      data: dto,
    });
  }

  async findOne(id: number) {
    const request = await this.prisma.request.findUnique({
      where: { id },
      include: { service: true },
    });
    if (request === null) {
      throw new NotFoundException(`Request with ID ${id} not found`);
    }
    return request;
  }

  async updateStatus(id: number, dto: UpdateRequestDto) {
    await this.findOne(id);
    return this.prisma.request.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.request.delete({ where: { id } });
  }
}
