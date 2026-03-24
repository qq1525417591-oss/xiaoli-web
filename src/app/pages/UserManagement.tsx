import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Search, Eye } from 'lucide-react';
import { mockUsers, User } from '../data/mockData';

export function UserManagement() {
  const [users] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredUsers = users.filter(
    (user) =>
      user.nickname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.wechatId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm) ||
      user.campus.includes(searchTerm)
  );

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">用户管理</h1>
        <p className="text-gray-500 mt-1">查看和管理所有注册用户信息</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>用户列表</CardTitle>
          <CardDescription>
            共 {users.length} 位用户
          </CardDescription>
          <div className="pt-4">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="搜索昵称、微信号、手机号或校区..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>昵称</TableHead>
                <TableHead>微信号</TableHead>
                <TableHead>性别</TableHead>
                <TableHead>手机号</TableHead>
                <TableHead>校区</TableHead>
                <TableHead>注册时间</TableHead>
                <TableHead>身份</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.nickname}</TableCell>
                  <TableCell>{user.wechatId}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-gray-50">
                      {user.gender}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.campus}</TableCell>
                  <TableCell>{user.registeredDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={user.role === '摄影师' ? 'default' : 'secondary'}
                      className={user.role === '摄影师' ? 'bg-indigo-600' : ''}
                    >
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewDetails(user)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      查看详情
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredUsers.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              没有找到匹配的用户
            </div>
          )}
        </CardContent>
      </Card>

      {/* 用户详情弹窗 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>用户详细信息</DialogTitle>
            <DialogDescription>
              查看用户的完整个人信息
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">昵称</p>
                  <p className="font-medium">{selectedUser.nickname}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">用户ID</p>
                  <p className="font-medium">{selectedUser.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">微信号</p>
                  <p className="font-medium">{selectedUser.wechatId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">性别</p>
                  <p className="font-medium">{selectedUser.gender}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">手机号</p>
                  <p className="font-medium">{selectedUser.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">生日</p>
                  <p className="font-medium">{selectedUser.birthday}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">校区</p>
                  <p className="font-medium">{selectedUser.campus}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">注册时间</p>
                  <p className="font-medium">{selectedUser.registeredDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">身份</p>
                  <Badge
                    variant={selectedUser.role === '摄影师' ? 'default' : 'secondary'}
                    className={selectedUser.role === '摄影师' ? 'bg-indigo-600' : ''}
                  >
                    {selectedUser.role}
                  </Badge>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}