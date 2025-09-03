import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn,  } from 'typeorm';
import { roles } from 'src/roles/entity/roles.entity'
import { Comment } from 'src/comment/entity/comment.entity'

@Entity()
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column({ type: 'enum', enum: ['draft', 'published'], default: 'draft' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ default: false})
  deleted: Boolean

  @ManyToOne(() => roles, (role) => role.posts, { onDelete: 'CASCADE' })
  user: roles;

  @OneToMany(() => Comment, (comment) => comment.post)
  comments: Comment[];
}
