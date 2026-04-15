import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Key,
  Shield,
  CheckCircle,
  XCircle,
  X,
  Check,
  AlertTriangle,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin-root" | "admin" | "user" | "viewer";
  lastActivity: string;
  createdAt: string;
  authMethod: "sso" | "ad" | "local" | "oauth";
  twoFactorEnabled: boolean;
}

interface UserFormData {
  name: string;
  email: string;
  role: string;
  authMethod: string;
  twoFactorEnabled: boolean;
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Paulo Egidio Rodrigues",
    email: "paulo.rodrigues@khon.ai",
    role: "admin-root",
    lastActivity: "há 2 horas",
    createdAt: "2024-01-15",
    authMethod: "sso",
    twoFactorEnabled: true,
  },
  {
    id: "2",
    name: "Maria Silva Santos",
    email: "maria.santos@khon.ai",
    role: "admin",
    lastActivity: "há 1 dia",
    createdAt: "2024-02-20",
    authMethod: "ad",
    twoFactorEnabled: true,
  },
  {
    id: "3",
    name: "João Pedro Almeida",
    email: "joao.almeida@khon.ai",
    role: "user",
    lastActivity: "há 3 dias",
    createdAt: "2024-03-10",
    authMethod: "local",
    twoFactorEnabled: false,
  },
  {
    id: "4",
    name: "Ana Carolina Costa",
    email: "ana.costa@khon.ai",
    role: "user",
    lastActivity: "há 5 horas",
    createdAt: "2024-03-15",
    authMethod: "sso",
    twoFactorEnabled: true,
  },
  {
    id: "5",
    name: "Carlos Eduardo Lima",
    email: "carlos.lima@khon.ai",
    role: "viewer",
    lastActivity: "há 2 dias",
    createdAt: "2024-03-20",
    authMethod: "local",
    twoFactorEnabled: false,
  },
];

function UserModal({
  user,
  onClose,
  onSave,
}: {
  user: User | null;
  onClose: () => void;
  onSave: (user: User) => void;
}) {
  const [formData, setFormData] = useState<UserFormData>({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "user",
    authMethod: user?.authMethod || "local",
    twoFactorEnabled: user?.twoFactorEnabled || false,
  });

  const handleSubmit = () => {
    const userData: User = {
      id: user?.id || Date.now().toString(),
      name: formData.name,
      email: formData.email,
      role: formData.role as User["role"],
      authMethod: formData.authMethod as User["authMethod"],
      twoFactorEnabled: formData.twoFactorEnabled,
      lastActivity: user?.lastActivity || "agora",
      createdAt: user?.createdAt || new Date().toISOString().split("T")[0],
    };
    onSave(userData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            {user ? "Editar Usuário" : "Adicionar Usuário"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Nome Completo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: João da Silva"
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Ex: joao.silva@empresa.com"
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>

          {/* Função/Papel */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Função/Papel *
            </label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              <option value="viewer">Viewer (Somente Visualização)</option>
              <option value="user">Usuário (Acesso Padrão)</option>
              <option value="admin">Administrador</option>
              <option value="admin-root">Admin Root (Acesso Total)</option>
            </select>
          </div>

          {/* Método de Autenticação */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Método de Autenticação *
            </label>
            <select
              value={formData.authMethod}
              onChange={(e) => setFormData({ ...formData, authMethod: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              <option value="local">Email/Senha Nativo</option>
              <option value="sso">SSO (Single Sign-On)</option>
              <option value="ad">Active Directory (AD)</option>
              <option value="oauth">OAuth</option>
            </select>
          </div>

          {/* 2FA */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Duplo Fator de Autenticação (2FA)
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  setFormData({ ...formData, twoFactorEnabled: !formData.twoFactorEnabled })
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  formData.twoFactorEnabled ? "bg-teal-500" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    formData.twoFactorEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <span className="text-sm text-gray-700">
                {formData.twoFactorEnabled ? "Ativado" : "Desativado"}
              </span>
            </div>
          </div>

          {/* Info Box */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex gap-3">
              <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900 mb-1">
                  Segurança e Permissões
                </p>
                <p className="text-xs text-blue-700">
                  As permissões de acesso serão aplicadas imediatamente após salvar. Para métodos
                  SSO/AD, certifique-se de que a conta está sincronizada.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={!formData.name || !formData.email}
            className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Check className="w-4 h-4" />
            {user ? "Salvar Alterações" : "Adicionar Usuário"}
          </button>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirmModal({
  user,
  onClose,
  onConfirm,
}: {
  user: User;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Confirmar Exclusão</h3>
              <p className="text-sm text-gray-600 mt-1">Esta ação não pode ser desfeita</p>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg mb-6">
            <p className="text-sm text-gray-700 mb-2">
              Você está prestes a excluir o usuário:
            </p>
            <p className="text-sm font-semibold text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-600">{user.email}</p>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Excluir Usuário
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UsersAccessControlPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadge = (role: User["role"]) => {
    const badges = {
      "admin-root": { label: "ADMIN ROOT", color: "bg-red-100 text-red-700" },
      admin: { label: "ADMIN", color: "bg-purple-100 text-purple-700" },
      user: { label: "USUÁRIO", color: "bg-blue-100 text-blue-700" },
      viewer: { label: "VIEWER", color: "bg-gray-100 text-gray-700" },
    };
    return badges[role];
  };

  const getAuthMethodLabel = (method: User["authMethod"]) => {
    const labels = {
      sso: "SSO",
      ad: "Active Directory",
      local: "Email/Senha",
      oauth: "OAuth",
    };
    return labels[method];
  };

  const handleSaveUser = (user: User) => {
    if (selectedUser) {
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
    } else {
      setUsers([...users, user]);
    }
    setSelectedUser(null);
    setShowAddModal(false);
  };

  const handleDeleteUser = () => {
    if (userToDelete) {
      setUsers(users.filter((u) => u.id !== userToDelete.id));
      setUserToDelete(null);
    }
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Gerenciamento de Usuários"
          subtitle="Gerencie usuários, papéis, autenticação e permissões de acesso ao sistema KHON.AI"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card padding="none">
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-gray-600 uppercase">Total de Usuários</p>
              <Shield className="w-4 h-4 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{users.length}</p>
          </div>
        </Card>
        <Card padding="none">
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-gray-600 uppercase">Admins</p>
              <Key className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {users.filter((u) => u.role === "admin" || u.role === "admin-root").length}
            </p>
          </div>
        </Card>
        <Card padding="none">
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-gray-600 uppercase">2FA Ativo</p>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {users.filter((u) => u.twoFactorEnabled).length}
            </p>
          </div>
        </Card>
        <Card padding="none">
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-gray-600 uppercase">SSO/AD</p>
              <Shield className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {users.filter((u) => u.authMethod === "sso" || u.authMethod === "ad").length}
            </p>
          </div>
        </Card>
      </div>

      {/* Search & Actions */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por nome, email ou função..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-3 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Adicionar Usuário
            </button>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    Função
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    Nome
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    Email
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    Última Atividade
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    Criado Em
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    Autenticação
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    2FA
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => {
                  const badge = getRoleBadge(user.role);
                  return (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <span
                          className={`px-2.5 py-1 text-xs font-semibold rounded ${badge.color}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm font-medium text-gray-900">{user.name}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">{user.email}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-600">{user.lastActivity}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-600">
                          {new Date(user.createdAt).toLocaleDateString("pt-BR")}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-gray-700">
                          {getAuthMethodLabel(user.authMethod)}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        {user.twoFactorEnabled ? (
                          <CheckCircle className="w-5 h-5 text-green-600 mx-auto" />
                        ) : (
                          <XCircle className="w-5 h-5 text-gray-300 mx-auto" />
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Visualizar"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="p-2 text-gray-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setUserToDelete(user)}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Excluir"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-sm text-gray-600">Nenhum usuário encontrado</p>
            </div>
          )}
        </div>
      </Card>

      {/* Modals */}
      {(selectedUser || showAddModal) && (
        <UserModal
          user={selectedUser}
          onClose={() => {
            setSelectedUser(null);
            setShowAddModal(false);
          }}
          onSave={handleSaveUser}
        />
      )}

      {userToDelete && (
        <DeleteConfirmModal
          user={userToDelete}
          onClose={() => setUserToDelete(null)}
          onConfirm={handleDeleteUser}
        />
      )}
    </PageLayout>
  );
}
