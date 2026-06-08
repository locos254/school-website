import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import NotFound from "@/pages/not-found";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const History = lazy(() => import("@/pages/History"));
const Leadership = lazy(() => import("@/pages/Leadership"));
const Contact = lazy(() => import("@/pages/Contact"));
const Academics = lazy(() => import("@/pages/Academics"));
const CBC = lazy(() => import("@/pages/CBC"));
const JuniorSchool = lazy(() => import("@/pages/JuniorSchool"));
const SeniorSchool = lazy(() => import("@/pages/SeniorSchool"));
const Departments = lazy(() => import("@/pages/Departments"));
const DepartmentDetail = lazy(() => import("@/pages/DepartmentDetail"));
const Admissions = lazy(() => import("@/pages/Admissions"));
const Fees = lazy(() => import("@/pages/Fees"));
const Facilities = lazy(() => import("@/pages/Facilities"));
const Library = lazy(() => import("@/pages/Library"));
const ICT = lazy(() => import("@/pages/ICT"));
const StudentLife = lazy(() => import("@/pages/StudentLife"));
const Sports = lazy(() => import("@/pages/Sports"));
const Clubs = lazy(() => import("@/pages/Clubs"));
const Health = lazy(() => import("@/pages/Health"));
const Guidance = lazy(() => import("@/pages/Guidance"));
const Achievements = lazy(() => import("@/pages/Achievements"));
const Alumni = lazy(() => import("@/pages/Alumni"));
const Community = lazy(() => import("@/pages/Community"));
const Projects = lazy(() => import("@/pages/Projects"));
const Parents = lazy(() => import("@/pages/Parents"));
const Rules = lazy(() => import("@/pages/Rules"));
const Calendar = lazy(() => import("@/pages/Calendar"));
const Anthem = lazy(() => import("@/pages/Anthem"));
const FAQs = lazy(() => import("@/pages/FAQs"));
const News = lazy(() => import("@/pages/News"));
const NewsArticle = lazy(() => import("@/pages/NewsArticle"));
const Events = lazy(() => import("@/pages/Events"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Downloads = lazy(() => import("@/pages/Downloads"));
const Careers = lazy(() => import("@/pages/Careers"));
const Newsletter = lazy(() => import("@/pages/Newsletter"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#6B1B2E] border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 text-sm font-medium">Loading...</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/" component={Home} />

          {/* About */}
          <Route path="/about" component={About} />
          <Route path="/history" component={History} />
          <Route path="/leadership" component={Leadership} />
          <Route path="/anthem" component={Anthem} />

          {/* Academics */}
          <Route path="/academics" component={Academics} />
          <Route path="/cbc" component={CBC} />
          <Route path="/junior-school" component={JuniorSchool} />
          <Route path="/senior-school" component={SeniorSchool} />
          <Route path="/departments" component={Departments} />
          <Route path="/departments/:slug" component={DepartmentDetail} />
          <Route path="/ict" component={ICT} />

          {/* Admissions */}
          <Route path="/admissions" component={Admissions} />
          <Route path="/fees" component={Fees} />

          {/* Facilities */}
          <Route path="/facilities" component={Facilities} />
          <Route path="/library" component={Library} />

          {/* Student Life */}
          <Route path="/student-life" component={StudentLife} />
          <Route path="/sports" component={Sports} />
          <Route path="/clubs" component={Clubs} />
          <Route path="/health" component={Health} />
          <Route path="/guidance" component={Guidance} />

          {/* Community */}
          <Route path="/achievements" component={Achievements} />
          <Route path="/alumni" component={Alumni} />
          <Route path="/community" component={Community} />
          <Route path="/projects" component={Projects} />

          {/* Info */}
          <Route path="/parents" component={Parents} />
          <Route path="/rules" component={Rules} />
          <Route path="/calendar" component={Calendar} />
          <Route path="/faqs" component={FAQs} />

          {/* Media */}
          <Route path="/news" component={News} />
          <Route path="/news/:id" component={NewsArticle} />
          <Route path="/events" component={Events} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/downloads" component={Downloads} />

          {/* Other */}
          <Route path="/contact" component={Contact} />
          <Route path="/careers" component={Careers} />
          <Route path="/newsletter" component={Newsletter} />

          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
