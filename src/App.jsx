import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router";

import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { TestPage } from "./pages/TestPage";

const AdminPage = lazy(() => import("./pages/AdminPage"));
const DecoPage = lazy(() => import("./pages/DecoPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));

export function App() {
    return (
        <Routes>
            <Route element={<RootLayout />}>
                <Route index element={<HomePage />} />
                <Route
                    path="dang-nhap"
                    element={
                        <Suspense fallback={<div className="min-h-[100svh] bg-paper" />}>
                            <LoginPage />
                        </Suspense>
                    }
                />
                <Route
                    path="admin"
                    element={
                        <Suspense fallback={<div className="min-h-[100svh] bg-paper" />}>
                            <AdminPage />
                        </Suspense>
                    }
                />
                <Route
                    path="deco"
                    element={
                        <Suspense fallback={<div className="min-h-[100svh] bg-paper" />}>
                            <DecoPage />
                        </Suspense>
                    }
                />
                <Route path="a" element={<Navigate to="/admin" replace />} />
                <Route path="test" element={<TestPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}

export default App;
