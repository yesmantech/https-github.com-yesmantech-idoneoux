import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '@/app/page';
import MainLayout from '@/components/layout/MainLayout';
import { AuthProvider } from '@/context/AuthContext';
import { SidebarProvider } from '@/context/SidebarContext';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

export default function App() {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <AuthProvider>
                    <SidebarProvider>
                        <Routes>
                            <Route path="/" element={
                                <MainLayout>
                                    <HomePage />
                                </MainLayout>
                            } />
                            {/* Placeholder routes for structure */}
                            <Route path="/login" element={<div>Login Page</div>} />
                            <Route path="/profile" element={<MainLayout><div>Profile Page</div></MainLayout>} />
                            <Route path="/concorsi/:category" element={<MainLayout><div>Category Page</div></MainLayout>} />
                        </Routes>
                    </SidebarProvider>
                </AuthProvider>
            </ErrorBoundary>
        </BrowserRouter>
    );
}