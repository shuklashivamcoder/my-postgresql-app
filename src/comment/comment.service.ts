import { Injectable, NotFoundException, UnauthorizedException, } from '@nestjs/common';
import { Comment } from './entity/comment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from 'src/post/entity/post.entity';
import { createcommentdto } from './dto/comment.dto';
import { roles } from 'src/roles/entity/roles.entity';



@Injectable()
export class CommentService {
    constructor(@InjectRepository(Comment) private commententity: Repository<Comment>,
        @InjectRepository(Post) private postentity: Repository<Post>,
        @InjectRepository(roles) private rolesentity: Repository<roles>
    ) { }


    // get post by id to see content and using commentonpost function and thier api to comment
    async getpostbyidtocomment(postid: number) {
        try {
            const post = await this.postentity.findOne({
                where: { id: postid }
            })
            if (!post) throw new NotFoundException(' post not found')
            return post
        } catch (error) {
            throw new NotFoundException('catch error while finding post to comment')
        }
    }


    // comment on post  reader and author only allowed
    async commentonpost(postid: number, data: createcommentdto, payload: any) {
        try {
            const post = await this.postentity.findOne({ where: { id: postid } });
            if (!post) throw new UnauthorizedException('post not found');

            const user = await this.rolesentity.findOne({ where: { id: payload.sub } });
            if (!user) throw new UnauthorizedException('user not found');


            const comment = this.commententity.create({
                comment: data.comment,
                post,
                user
            });

            const sucessfull = await this.commententity.save(comment);
            return {
                userid: user.id,
                comment: data.comment,
                post: post
            }

        } catch (error) {
            console.log(error);
            throw new UnauthorizedException('catch error while commenting');
        }
    }

    // author can delete only thier comment on post
    async deletecommentonpost(commentid: number, payload: any) {
        try {
            const comment = await this.commententity.findOne({
                where: { id: commentid },
                relations: ['user', 'post']
            })
            if (!comment) {
                throw new NotFoundException('comment not found ')
            }

            if (comment?.user.id !== payload.sub) {
                throw new UnauthorizedException('you cannot delete this comment')
            }

            comment.deleted = true
            await this.commententity.save(comment);

            return {
                message: 'comment deleted succuess fully'
            }

        } catch (error) {
            throw error || 'catch error'
        }
    }

    // only admin can delete comment
    async adminwilldeletecomment(commentid: number, payload: any) {
        try {
            const comment = await this.commententity.findOne({
                where: { id: commentid },
                relations: ['user', 'post']
            })
            if (!comment) {
                throw new NotFoundException('comment not found ')
            }
            if (payload.role !== 'admin') {
                throw new UnauthorizedException('you cannot delete this comment you are not authorized to delete this')
            }
            await this.commententity.remove(comment);
            return {
                message: 'comment deleted succuess fully'
            }
        } catch (error) {
            throw error || 'catch error'
        }
    }

}
//POST /posts/:id/comments → Reader/Author: add comment to post.
//DELETE /comments/:id → Author/Admin: delete own or any comment.