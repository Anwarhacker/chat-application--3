import UserList from '../UserList';

export default function UserListExample() {
  const users = [
    { id: '1', username: 'Alice' },
    { id: '2', username: 'Bob' },
    { id: '3', username: 'Charlie' },
  ];

  return (
    <div className="h-96">
      <UserList users={users} currentUserId="1" />
    </div>
  );
}
