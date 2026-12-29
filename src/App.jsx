import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ForcePasswordChangeModal from './components/ForcePasswordChangeModal';

const Layout = lazy(() => import('./components/Layout'));
const Login = lazy(() => import('./pages/Login'));
const Unauthorized = lazy(() => import('./pages/Unauthorized'));

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Shops = lazy(() => import('./pages/Shops'));
const POS = lazy(() => import('./pages/POS'));
const AuditLogs = lazy(() => import('./pages/AuditLogs'));
const Users = lazy(() => import('./pages/Users'));
const Products = lazy(() => import('./pages/Products'));
const Stock = lazy(() => import('./pages/Stock'));
const Sales = lazy(() => import('./pages/Sales'));
const Customers = lazy(() => import('./pages/Customers'));
const Suppliers = lazy(() => import('./pages/Suppliers'));
const Report = lazy(() => import('./pages/Report'));
const CompanySettings = lazy(() => import('./pages/CompanySettings'));

const App = () => {
    return (
        <AuthProvider>
            <Router basename='shoplink'>
                <Toaster position="top-right" />
                <ForcePasswordChangeModal />
                    <Suspense fallback={<div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto" /></div>}>
                        <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/unauthorized" element={<Unauthorized />} />

                    {/* Shops Management — now inside Layout */}
                    <Route
                        path="/shops"
                        element={
                            <ProtectedRoute allowedRoles={['owner']} skipShopGuard>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Shops />} />
                    </Route>

                    {/* POS — now inside Layout */}
                    <Route
                        path="/pos"
                        element={
                            <ProtectedRoute allowedRoles={['cashier', 'manager', 'owner']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<POS />} />
                    </Route>

                    {/* Admin Dashboard (Owner) — nested inside Layout */}
                    <Route
                        path="/dashboard/admin"
                        element={
                            <ProtectedRoute allowedRoles={['owner']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Dashboard />} />
                        <Route path="report" element={<Report />} />
                    </Route>

                    {/* Shop Dashboard (Manager) — nested inside Layout */}
                    <Route
                        path="/dashboard/shop"
                        element={
                            <ProtectedRoute allowedRoles={['manager']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Dashboard />} />
                        <Route path="report" element={<Report />} />
                    </Route>

                    <Route
                        path="/users"
                        element={
                            <ProtectedRoute allowedRoles={['owner', 'manager']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Users />} />
                    </Route>

                    <Route
                        path="/products"
                        element={
                            <ProtectedRoute allowedRoles={['owner', 'manager']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Products />} />
                    </Route>

                    <Route
                        path="/stock"
                        element={
                            <ProtectedRoute allowedRoles={['owner', 'manager','cashier']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Stock />} />
                    </Route>

                    <Route
                        path="/sales"
                        element={
                            <ProtectedRoute allowedRoles={['owner', 'manager', 'cashier']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Sales />} />
                    </Route>

                    <Route
                        path="/customers"
                        element={
                            <ProtectedRoute allowedRoles={['owner', 'manager', 'cashier']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Customers />} />
                    </Route>

                    {/* Generic /dashboard — redirects to correct role route */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Dashboard />} />
                    </Route>

                    <Route
                        path="/audit-logs"
                        element={
                            <ProtectedRoute allowedRoles={['owner']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<AuditLogs />} />
                    </Route>

                    <Route
                        path="/company-settings"
                        element={
                            <ProtectedRoute allowedRoles={['owner']} skipShopGuard>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<CompanySettings />} />
                    </Route>

                    <Route
                        path="/reports"
                        element={
                            <ProtectedRoute allowedRoles={['owner', 'manager']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Report />} />
                    </Route>

                    <Route
                        path="/suppliers"
                        element={
                            <ProtectedRoute allowedRoles={['owner', 'manager']}>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Suppliers />} />
                    </Route>

                    {/* Fallback */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </Suspense>
                </Router>
        </AuthProvider>
    );
};

export default App;
