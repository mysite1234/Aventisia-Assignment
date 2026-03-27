// app/page.js
import DashboardLayout from '../components/templates/DashboardLayout';
import KnowledgeBaseGrid from '../components/organisms/KnowledgeBaseGrid';

export default function KnowledgeBasePage() {
  return (
    <DashboardLayout>
      <KnowledgeBaseGrid />
    </DashboardLayout>
  );
}
