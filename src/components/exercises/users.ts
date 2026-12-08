export const users = [
  { id: 1, name: 'user1', surn: 'surn1', age: 30 },
  { id: 2, name: 'user2', surn: 'surn2', age: 31 },
  { id: 3, name: 'user3', surn: 'surn3', age: 32 },
] satisfies [UserData, UserData, UserData];
type UserData = { id: number; name: string; surn: string; age: number };
