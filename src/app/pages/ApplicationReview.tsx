import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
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
  DialogFooter,
} from '../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { CheckCircle, XCircle, Clock, Eye } from 'lucide-react';
import { mockApplications, Application } from '../data/mockData';
import { toast } from 'sonner';

export function ApplicationReview() {
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const handleViewDetails = (application: Application) => {
    setSelectedApplication(application);
    setRejectReason('');
    setIsDialogOpen(true);
  };

  const handleApprove = (id: string) => {
    setApplications(
      applications.map((app) =>
        app.id === id ? { ...app, status: 'approved' as const } : app
      )
    );
    setRejectReason('');
    setIsDialogOpen(false);
    toast.success('申请已通过审批');
  };

  const handleReject = (id: string) => {
    if (!rejectReason.trim()) {
      toast.error('请填写拒绝理由');
      return;
    }
    
    setApplications(
      applications.map((app) =>
        app.id === id ? { ...app, status: 'rejected' as const, rejectReason: rejectReason } : app
      )
    );
    setRejectReason('');
    setIsDialogOpen(false);
    toast.error('申请已被拒绝，拒绝理由已发送');
  };

  const getStatusBadge = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
          <Clock className="h-3 w-3 mr-1" />
          待审批
        </Badge>;
      case 'approved':
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <CheckCircle className="h-3 w-3 mr-1" />
          已通过
        </Badge>;
      case 'rejected':
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
          <XCircle className="h-3 w-3 mr-1" />
          已拒绝
        </Badge>;
    }
  };

  const pendingApps = applications.filter((app) => app.status === 'pending');
  const approvedApps = applications.filter((app) => app.status === 'approved');
  const rejectedApps = applications.filter((app) => app.status === 'rejected');

  const renderTable = (apps: Application[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>昵称</TableHead>
          <TableHead>微信号</TableHead>
          <TableHead>擅长风格</TableHead>
          <TableHead>价格范围</TableHead>
          <TableHead>提交日期</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {apps.map((app) => (
          <TableRow key={app.id}>
            <TableCell className="font-medium">{app.nickname}</TableCell>
            <TableCell>{app.wechatId}</TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-1">
                {app.specialties.slice(0, 2).map((specialty, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {specialty}
                  </Badge>
                ))}
                {app.specialties.length > 2 && (
                  <Badge variant="secondary" className="text-xs">
                    +{app.specialties.length - 2}
                  </Badge>
                )}
              </div>
            </TableCell>
            <TableCell className="text-sm">{app.priceRange}</TableCell>
            <TableCell>{app.submittedDate}</TableCell>
            <TableCell>{getStatusBadge(app.status)}</TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleViewDetails(app)}
              >
                <Eye className="h-4 w-4 mr-1" />
                查看详情
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">入驻审批</h1>
        <p className="text-gray-500 mt-1">审核服务提供者的入驻申请</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">待审批</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{pendingApps.length}</div>
            <p className="text-xs text-gray-500 mt-1">需要处理的申请</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">已通过</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-green-600">{approvedApps.length}</div>
            <p className="text-xs text-gray-500 mt-1">审批通过的申请</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">已拒绝</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-red-600">{rejectedApps.length}</div>
            <p className="text-xs text-gray-500 mt-1">被拒绝的申请</p>
          </CardContent>
        </Card>
      </div>

      {/* 申请列表 */}
      <Card>
        <CardHeader>
          <CardTitle>申请列表</CardTitle>
          <CardDescription>管理所有入驻申请</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="pending">
            <TabsList>
              <TabsTrigger value="pending">
                待审批 ({pendingApps.length})
              </TabsTrigger>
              <TabsTrigger value="approved">
                已通过 ({approvedApps.length})
              </TabsTrigger>
              <TabsTrigger value="rejected">
                已拒绝 ({rejectedApps.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="mt-4">
              {pendingApps.length > 0 ? (
                renderTable(pendingApps)
              ) : (
                <div className="text-center py-8 text-gray-500">
                  暂无待审批申请
                </div>
              )}
            </TabsContent>

            <TabsContent value="approved" className="mt-4">
              {approvedApps.length > 0 ? (
                renderTable(approvedApps)
              ) : (
                <div className="text-center py-8 text-gray-500">
                  暂无已通过申请
                </div>
              )}
            </TabsContent>

            <TabsContent value="rejected" className="mt-4">
              {rejectedApps.length > 0 ? (
                renderTable(rejectedApps)
              ) : (
                <div className="text-center py-8 text-gray-500">
                  暂无已拒绝申请
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* 申请详情弹窗 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>申请详情</DialogTitle>
            <DialogDescription>
              查看完整的入驻申请信息
            </DialogDescription>
          </DialogHeader>
          {selectedApplication && (
            <div className="space-y-6">
              {/* 基本信息 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">昵称</p>
                  <p className="font-medium">{selectedApplication.nickname}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">微信号</p>
                  <p className="font-medium">{selectedApplication.wechatId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">价格范围</p>
                  <p className="font-medium">{selectedApplication.priceRange}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">提交日期</p>
                  <p className="font-medium">{selectedApplication.submittedDate}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-500 mb-2">擅长风格</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedApplication.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-500">个人简介</p>
                  <p className="font-medium mt-1 leading-relaxed">{selectedApplication.bio}</p>
                </div>
              </div>

              {/* 作品展示 */}
              <div>
                <p className="text-sm text-gray-500 mb-3">作品展示</p>
                <div className="grid grid-cols-3 gap-4">
                  {selectedApplication.portfolioImages.map((image, index) => (
                    <div
                      key={index}
                      className="aspect-square rounded-lg overflow-hidden bg-gray-100 border border-gray-200"
                    >
                      <img
                        src={image}
                        alt={`作品 ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 当前状态 */}
              <div>
                <p className="text-sm text-gray-500">当前状态</p>
                <div className="mt-1">{getStatusBadge(selectedApplication.status)}</div>
              </div>

              {/* 拒绝理由显示 */}
              {selectedApplication.status === 'rejected' && selectedApplication.rejectReason && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-red-900 mb-1">拒绝理由</p>
                  <p className="text-sm text-red-700">{selectedApplication.rejectReason}</p>
                </div>
              )}

              {/* 管理员留言框 - 仅待审批状态显示 */}
              {selectedApplication.status === 'pending' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    管理员留言 <span className="text-red-500">（拒绝时必填）</span>
                  </label>
                  <Textarea
                    placeholder="如需拒绝此申请，请在此填写拒绝理由..."
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                  <p className="text-xs text-gray-500">
                    通过审批无需填写留言，拒绝时必须填写拒绝理由。
                  </p>
                </div>
              )}
            </div>
          )}
          {selectedApplication && selectedApplication.status === 'pending' && (
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => handleReject(selectedApplication.id)}
              >
                <XCircle className="h-4 w-4 mr-2" />
                拒绝
              </Button>
              <Button
                onClick={() => handleApprove(selectedApplication.id)}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                通过
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}