import { useState } from 'react';

const initUsers = [
  { id: 1, name: 'user1', surname: 'surn1', age: 30 },
  { id: 2, name: 'user2', surname: 'surn2', age: 31 },
  { id: 3, name: 'user3', surname: 'surn3', age: 32 },
];

const User = ({
  name,
  surname,
  age,
}: Omit<(typeof initUsers)[number], 'id'>) => {
  return (
    <li>
      {name} {surname}, {age} лет
    </li>
  );
};

const Users = () => {
  const [users] = useState(initUsers);

  return (
    <ul>
      {users.map((user) => (
        <User
          key={user.id}
          name={user.name}
          surname={user.surname}
          age={user.age}
        />
      ))}
    </ul>
  );
};

const PrimeComponentsPassingStates = () => {
  return <Users />;
};

export default PrimeComponentsPassingStates;
