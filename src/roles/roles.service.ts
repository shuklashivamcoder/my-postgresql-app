import { HttpException, HttpStatus, Injectable, NotFoundException, UnauthorizedException, UseInterceptors } from '@nestjs/common';
import { createrolesinterface } from './interface/roles.interface';
import { createrolesdto } from './dto/roles.dto';
import { roles } from './entity/roles.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt'




@Injectable()
export class RolesService {
    constructor(@InjectRepository(roles) private rolesentity: Repository<roles>, private jwtservice: JwtService) { }

    async getalluserdata(page: number, limit: number) {
        try {

            const skip = (page - 1) * limit;

            const [data, total] = await this.rolesentity.findAndCount({
                skip: skip,
                take: limit

            });
            if (!data || !total) throw new NotFoundException('failed to found all user data')
            return { data, total };

        } catch (error) {
            throw new NotFoundException('failed to fetch data from db')
        }
    }


    async createuser(data: createrolesdto): Promise<roles> {
        try {
            const salt = await bcrypt.genSalt(5)
            const hashedpassword = await bcrypt.hash(data.password, salt)
            data.password = hashedpassword;
            const createuser = this.rolesentity.create(data)
            return this.rolesentity.save(createuser)
        } catch (error) {
            throw new HttpException('failed to create user', HttpStatus.BAD_REQUEST)
        }

    }

    async loginuser(data: Partial<createrolesdto>) {
        try {
            const { email, password } = data;

            if (!email || !password) {
                throw new NotFoundException('email and password required')
            }
            const existeduser = await this.rolesentity.findOne({
                where: { email }
            })
            if (!existeduser) {
                throw new NotFoundException('user not found please check email or password')
            }

            const truepassword = await bcrypt.compare(password, existeduser.password)
            if (!truepassword) throw new NotFoundException('password not matched')
            const payload = { sub: existeduser.id, email: existeduser.email, role: existeduser.role }
            const accesstoken = this.jwtservice.sign(payload, {
                secret: process.env.JWT_SECRET_KEY,
                expiresIn: '1h'
            });

            const refreshtoken = this.jwtservice.sign(payload, {
                secret: process.env.JWT_REFRESH_TOKEN_KEY,
                expiresIn: '7d'
            })
            existeduser.refreshtoken = refreshtoken
            await this.rolesentity.save(existeduser)


            return {
                accesstoken,
                refreshtoken,
            }
        } catch (error) {
            console.log(error)
            throw new UnauthorizedException('catch error')
        }
    }

    async refreshtoken(userid: number, refreshToken) {
        try {

            if (!userid || !refreshToken) {
                throw new NotFoundException('id and refreshtoken not found')
            }
            const user = await this.rolesentity.findOne({
                where: { id: userid }
            })

            if (!user) {
                throw new NotFoundException('user not found')
            }

  
            if (refreshToken != user.refreshtoken) {
                throw new UnauthorizedException('refreshtoken not matched')
            }

            const payload = { sub: user.id, email: user.email, role: user.role }
            const newaccesstoken = this.jwtservice.sign(payload, {
                secret: process.env.JWT_SECRET_KEY,
                expiresIn: '1h'
            })
            return { acces_token: newaccesstoken }

        } catch (error) {
            console.log(error)
            throw new UnauthorizedException(error)
        }
    }
}
