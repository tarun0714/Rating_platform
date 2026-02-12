import { Role } from '@prisma/client';
export declare class FilterUsersDto {
    name?: string;
    email?: string;
    address?: string;
    role?: Role;
}
