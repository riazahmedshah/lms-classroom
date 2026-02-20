export interface IUser {
  name: string,
  email: string,
  image:string,
  googleId: string,
  driveRootFolderId: string,
  googleRefreshToken: string,
  role: 'SUPER_ADMIN' | 'SUBJECT_ADMIN' | 'STUDENT',
  createdAt: Date,
  updatedAt: Date
}