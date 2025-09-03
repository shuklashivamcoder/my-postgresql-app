import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { roles } from 'src/roles/entity/roles.entity'; 
import { Post } from 'src/post/entity/post.entity'

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  comment: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({default: false })
  deleted: Boolean

  @ManyToOne(() => roles, (role) => role.comments, { onDelete: 'CASCADE' })
  user: roles;

  @ManyToOne(() => Post, (post) => post.comments, { onDelete: 'CASCADE' })
  post: Post;
}
