import DriverPerformanceAnalytics from "@/components/dashboard/reviews/DriverPerformanceAnalytics";
import RecentReviewTakeAction from "@/components/dashboard/reviews/RecentReviewTakeAction";
import RecentRiderReviews from "@/components/dashboard/reviews/RecentRiderReviews";
import DashboardHeader from "@/components/header/DashBoardHeader";

export default function AdminReviewsPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader title="Review & Feedback" tagline="Monitor driver performance, read rider review and take action when needed"/>

      {/* Content for Review & Feedback page can be added here */}
      <RecentRiderReviews />
      <DriverPerformanceAnalytics />
      <RecentReviewTakeAction />
    </div>
  );
}
