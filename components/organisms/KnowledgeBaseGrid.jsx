// organisms/KnowledgeBaseGrid.jsx
"use client";
import { useState } from "react";
import KnowledgeCard from "../molecules/KnowledgeCard";
import Pagination from "../molecules/Pagination";
import SearchBar from "../molecules/SearchBar";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import Text from "../atoms/Text";
import Drawer from "./Drawer";
import CreateKnowledgeBaseForm from "../molecules/forms/CreateKnowledgeBaseForm";

const ALL_ENTRIES = [
  {
    id: 1,
    title: "Customer Onboarding Guide",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 2,
    title: "API Integration Handbook",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 3,
    title: "Product FAQ Library",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 4,
    title: "Support Escalation Playbook",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 5,
    title: "Security Compliance Docs",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 6,
    title: "Engineering Best Practices",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
];

export default function KnowledgeBaseGrid() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDrawer, setOpenDrawer] = useState(false);
  const filtered = ALL_ENTRIES.filter(
    (e) =>
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.description.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const start = (currentPage - 1) * rowsPerPage;
  const visible = filtered.slice(start, start + rowsPerPage);

  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6 flex-shrink-0">
        <Text variant="h2" className="text-xl font-bold text-text-primary">
          Knowledge Base
        </Text>
        <div className="flex items-center gap-3">
          <SearchBar
            placeholder="Search..."
            onSearch={(val) => {
              setSearch(val);
              setCurrentPage(1);
            }}
            className="w-56"
          />
          <Button
            variant="primary"
            size="md"
            onClick={() => setOpenDrawer(true)}
            icon={<Icon name="plus" size={14} className="text-white" />}
          >
            Create New
          </Button>
        </div>
      </div>

      <Drawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        title="Create New Knowledge Base"
      >
        <CreateKnowledgeBaseForm />
      </Drawer>

      {/* Card grid */}
      <div className="flex-1 overflow-y-auto">
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((entry, i) => (
              <KnowledgeCard
                key={entry.id}
                title={entry.title}
                description={entry.description}
                createdOn={entry.createdOn}
                style={{ animationDelay: `${i * 60}ms`, opacity: 0 }}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Icon
              name="knowledgeBase"
              size={40}
              className="text-text-muted mb-3"
            />
            <Text variant="h4" className="mb-1">
              No entries found
            </Text>
            <Text variant="body">
              Try a different search term or create a new entry.
            </Text>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex-shrink-0 border-t border-surface-border mt-4">
        <Pagination
          totalRows={filtered.length}
          rowsPerPage={rowsPerPage}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(n) => {
            setRowsPerPage(n);
            setCurrentPage(1);
          }}
        />
      </div>
    </div>
  );
}
