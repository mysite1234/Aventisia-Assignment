'use client';
import Input from '../../atoms/Input';
export default function CreateKnowledgeBaseForm() {
  return (
    <div className="flex flex-col gap-4">
      
      <div>
        <label className="text-sm text-text-primary font-medium">
          Name <span className="text-red-500">*</span>
        </label>
        <Input placeholder="Name" className="mt-1" />
      </div>

      <div>
        <label className="text-sm text-text-primary font-medium">
          Description
        </label>
        <textarea
          placeholder="Description"
          className="mt-1 w-full border border-surface-border rounded-lg p-3 text-sm
          focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          rows={4}
        />
      </div>

      <div>
        <label className="text-sm text-text-primary font-medium">
          Vector Store <span className="text-red-500">*</span>
        </label>
        <select className="mt-1 w-full border border-surface-border rounded-lg p-2 text-sm">
          <option>Qdrant</option>
        </select>
      </div>

      <div>
        <label className="text-sm text-text-primary font-medium">
          LLM Embedding Model <span className="text-red-500">*</span>
        </label>
        <select className="mt-1 w-full border border-surface-border rounded-lg p-2 text-sm">
          <option>text-embedding-ada-002</option>
        </select>
      </div>

    </div>
  );
}