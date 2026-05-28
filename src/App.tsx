import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { FaviconUpdater } from "@/components/FaviconUpdater";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { MotionConfigProvider } from "@/components/motion/MotionConfigProvider";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Suspense, lazy } from "react";
import Index from "./pages/Index";

const Solucoes = lazy(() => import("./pages/Solucoes"));
const Sobre = lazy(() => import("./pages/Sobre"));
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <FaviconUpdater />
          <ErrorBoundary>
            <SmoothScrollProvider>
              <MotionConfigProvider>
                <Suspense fallback={null}>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/solucoes" element={<Solucoes />} />
                    <Route path="/sobre" element={<Sobre />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </MotionConfigProvider>
            </SmoothScrollProvider>
          </ErrorBoundary>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
