
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { AuthProvider } from '@/context/AuthContext';
import { SidebarProvider } from '@/context/SidebarContext';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

// Pages
import HomePage from '@/app/page';
import LoginPage from '@/app/login/page';
import ProfilePage from '@/app/profile/page';
import ProfileSettingsPage from '@/app/profile/settings/page';
import UnifiedLeaderboardPage from '@/app/leaderboard/UnifiedLeaderboardPage';
import ConcorsoHubPage from '@/app/concorsi/[category]/page';
import ContestPage from '@/app/concorsi/[category]/[role]/page';
import QuizRunnerPage from '@/app/quiz/run/[attemptId]/page';
import QuizResultsPage from '@/app/quiz/results/[attemptId]/page';
import ExplanationPage from '@/app/quiz/explanations/[attemptId]/[questionId]/page';
import BlogIndexPage from '@/app/blog/page';
import BlogPostPage from '@/app/blog/[slug]/page';
import CustomQuizWizardPage from '@/app/concorsi/[category]/[role]/[contestSlug]/custom/page';

export default function App() {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <AuthProvider>
                    <SidebarProvider>
                        <Routes>
                            <Route path="/login" element={<LoginPage />} />
                            
                            <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
                            
                            <Route path="/profile" element={<MainLayout><ProfilePage /></MainLayout>} />
                            <Route path="/profile/settings" element={<MainLayout><ProfileSettingsPage /></MainLayout>} />
                            
                            <Route path="/leaderboard" element={<MainLayout><UnifiedLeaderboardPage /></MainLayout>} />
                            
                            {/* Concorsi Flow */}
                            <Route path="/concorsi/:category" element={<MainLayout><ConcorsoHubPage /></MainLayout>} />
                            <Route path="/concorsi/:category/:role/:contestSlug" element={<MainLayout><ContestPage /></MainLayout>} />
                            
                            {/* Quiz Flow */}
                            <Route path="/concorsi/:category/:role/:contestSlug/custom" element={<MainLayout><CustomQuizWizardPage /></MainLayout>} />
                            <Route path="/quiz/run/:attemptId" element={<QuizRunnerPage />} />
                            <Route path="/quiz/results/:attemptId" element={<QuizResultsPage />} />
                            <Route path="/quiz/explanations/:attemptId/:questionId" element={<ExplanationPage />} />

                            {/* Blog */}
                            <Route path="/blog" element={<MainLayout><BlogIndexPage /></MainLayout>} />
                            <Route path="/blog/:slug" element={<MainLayout><BlogPostPage /></MainLayout>} />

                        </Routes>
                    </SidebarProvider>
                </AuthProvider>
            </ErrorBoundary>
        </BrowserRouter>
    );
}
