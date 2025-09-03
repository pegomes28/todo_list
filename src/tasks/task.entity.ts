// src/products/entities/product.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'tasks' }) // Mapeia para uma tabela chamada 'products'
export class TaskEntity {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column({ length: 100 }) 
  title: string;

  @Column({ length: 150 }) 
  desc: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}