import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import JobLoanPage from './pages/JobLoanPage';
import BusinessLoanPage from './pages/BusinessLoanPage';
import CreditScorePage from './pages/CreditScorePage';
import EMICalculatorPage from './pages/EMICalculatorPage';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const jobLoanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/job-loan',
  component: JobLoanPage,
});

const businessLoanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/business-loan',
  component: BusinessLoanPage,
});

const creditScoreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/credit-score',
  component: CreditScorePage,
});

const emiCalculatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/emi-calculator',
  component: EMICalculatorPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  jobLoanRoute,
  businessLoanRoute,
  creditScoreRoute,
  emiCalculatorRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
