import * as bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';
import { PublicUser, User } from './users.interface';
import { UserPayload } from './users.dto';

@Injectable()
export class UsersRepository {
  private users: User[] = [
    {
      id: '1',
      name: 'Alice',
      email: 'alice@example.com',
      password: '$2a$10$F4riUmvzSvmOmFGGHewf1./99Qxn1Pa7LMtO1govG.TV6u68tCv62', // password
      roles: ['user', 'admin'],
    },
    {
      id: '2',
      name: 'Bob',
      email: 'bob@example.com',
      password: '$2a$10$F4riUmvzSvmOmFGGHewf1./99Qxn1Pa7LMtO1govG.TV6u68tCv62', // password
      roles: ['user'],
    },
  ];

  private toPublicUser(user: User): PublicUser {
    const { password: _, ...publicUser } = user;
    return publicUser;
  }

  findAll(): PublicUser[] {
    return this.users.map((user) => this.toPublicUser(user));
  }

  findById(id: string): PublicUser | undefined {
    const user = this.users.find((user) => user.id === id);
    return user ? this.toPublicUser(user) : undefined;
  }

  findOneBy(filter: Partial<User>): Promise<PublicUser | null> {
    const user = this.users.find((u) =>
      Object.entries(filter).every(([key, value]) => u[key] === value),
    );
    return Promise.resolve(user ? this.toPublicUser(user) : null);
  }

  findByEmail(email: string): PublicUser | undefined {
    const user = this.users.find((user) => user.email === email);
    return user ? this.toPublicUser(user) : undefined;
  }

  findByEmailWithPassword(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
  }

  create(data: UserPayload): PublicUser {
    const user: User = {
      id: Date.now().toString(),
      ...data,
      password: bcrypt.hashSync(data.password, 10),
      roles: ['user'],
    };
    this.users.push(user);
    return this.toPublicUser(user);
  }

  update(id: string, data: Partial<UserPayload>): PublicUser | undefined {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return undefined;
    if (data.password) {
      data.password = bcrypt.hashSync(data.password, 10);
    }
    this.users[index] = { ...this.users[index], ...data };
    return this.toPublicUser(this.users[index]);
  }

  delete(id: string): boolean {
    const before = this.users.length;
    this.users = this.users.filter((user) => user.id !== id);
    return this.users.length < before;
  }
}
