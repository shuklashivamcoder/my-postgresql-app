import { ConflictException, Injectable, NotFoundException, Query, Search, UnauthorizedException } from '@nestjs/common';
import { CreatePostDto } from './dto/post.dto';
import { Post } from './entity/post.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from 'src/comment/entity/comment.entity';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
    constructor(@InjectRepository(Post) private Postentity: Repository<Post>,
        @InjectRepository(Comment) private commententity: Repository<Comment>
    ) {
    }

    async getallpost(page: number, limit: number, search?: string, paginate?: string) {
        try {
            if (paginate === 'false') {
                const data = await this.Postentity.find()

                return { data, total: null }
            }
            const skip = (page - 1) * limit;

            let query = this.Postentity.createQueryBuilder('post')
                .skip(skip)
                .take(limit);

            if (search) {
                query = query.where('post.title LIKE :search', { search: `%${search}%` });
            }

            const [data, total] = await query.getManyAndCount();

            if (!data.length) {
                throw new NotFoundException('No posts found');
            }

            return {
                data,
                total
            };

        } catch (error) {
            throw error;
        }
    }

    async createpost(data: CreatePostDto, user: any): Promise<Post> {
        try {
            const existtitle = await this.Postentity.findOne({
                where: { title: data.title }
            })
            if (existtitle) throw new ConflictException('title already exist')

            const createpost = this.Postentity.create({
                ...data,
                user: { id: user.sub },
            })
            const createdpost = await this.Postentity.save(createpost)
            return createdpost

        } catch (error) {
            throw error
        }
    }
    async getpostwithcomment(postid: number) {
        try {

            const post = await this.Postentity.findOne({
                where: { id: postid },
                relations: ['comments'],
            })
            if (!post) throw new NotFoundException('post not found')

            return {
                data: post,
            }
        } catch (error) {
            throw error

        }
    }
    async updateownpost(postid: number, data: UpdatePostDto, payload: any) {
        try {
            const posttobeupdated = await this.Postentity.findOne({
                where: { id: postid },
                relations: ['user']
            })
            if (!posttobeupdated) {
                throw new NotFoundException('post not found')
            }

            if (posttobeupdated.user.id !== payload.sub) {
                throw new NotFoundException('you are not able to update this post this is not your post')
            }
            const updated = await Object.assign(posttobeupdated, data)
            await this.Postentity.save(updated)

            return {
                data: updated,
                // userid: posttobeupdated.user.id
            }
        } catch (error) {
            throw error

        }
    }

    async deletepostonlyadminorauthor(postid: number, user: any) {
        try {
            if (user.role == 'author') {
                const posttobedeleted = await this.Postentity.findOne({
                    where: { id: postid },
                    relations: ["user"]
                })

                if (!posttobedeleted) { throw new UnauthorizedException('not found') }

                if (posttobedeleted?.user.id !== user.sub) throw new UnauthorizedException('you cannot delete others post')

                posttobedeleted.deleted = true;
                await this.Postentity.save(posttobedeleted)

                return {
                    data: 'deleted successfully'
                }
            }
            const posttobedeleted = await this.Postentity.findOne({
                where: { id: postid },
                relations: ["user"]
            })

            if (!posttobedeleted) { throw new NotFoundException("post not found ") }



            posttobedeleted.deleted = true;
            await this.Postentity.save(posttobedeleted)

            return {
                data: 'deleted successfully'
            }


        } catch (error) {
            throw error
        }
    }
}
