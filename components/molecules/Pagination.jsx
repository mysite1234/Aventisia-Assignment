// molecules/Pagination.jsx
'use client';
import Icon from '../atoms/Icon';
import Text from '../atoms/Text';

export default function Pagination({
  totalRows = 6,
  rowsPerPage = 10,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  onRowsPerPageChange,
}) {
  const rowOptions = [5, 10, 20, 50];

  return (
    <div className="flex items-center justify-between px-4 py-4 bg-white rounded-lg">
      <Text variant="small" className="text-text-secondary font-medium">
        {totalRows} rows
      </Text>

      <div className="flex items-center gap-6">
        {/* Rows per page */}
        <div className="flex items-center gap-2">
          <Text variant="small" className="text-text-secondary font-medium">
            Rows per page
          </Text>
          <div className="relative h-9">
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange?.(Number(e.target.value))}
              className="appearance-none bg-white border border-gray-200 rounded-lg pl-3 pr-8 h-full text-sm font-medium
                text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple/40 
                cursor-pointer hover:border-gray-300 transition-colors"
            >
              {rowOptions.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <Icon name="chevronDown" size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
          </div>
        </div>

        {/* Page info */}
        <div className="flex items-center gap-1 h-9">
          <Text variant="small" className="text-text-secondary">
            Page
          </Text>
          <span className="text-sm font-semibold text-text-primary min-w-[2rem] text-center">
            {currentPage}
          </span>
          <Text variant="small" className="text-text-secondary">
            of {totalPages}
          </Text>
        </div>

        {/* Page controls with separate borders and consistent height */}
        <div className="flex items-center gap-2">
          {[
            { icon: 'chevronFirst',  action: () => onPageChange?.(1),                disabled: currentPage === 1 },
            { icon: 'chevronLeft',   action: () => onPageChange?.(currentPage - 1),  disabled: currentPage === 1 },
            { icon: 'chevronRight',  action: () => onPageChange?.(currentPage + 1),  disabled: currentPage === totalPages },
            { icon: 'chevronLast',   action: () => onPageChange?.(totalPages),        disabled: currentPage === totalPages },
          ].map(({ icon, action, disabled }) => (
            <button
              key={icon}
              onClick={action}
              disabled={disabled}
              className="w-9 h-9 rounded-lg border border-gray-200 bg-white text-text-secondary 
                hover:bg-gray-50 hover:border-gray-300 hover:text-brand-purple
                disabled:opacity-40 disabled:cursor-not-allowed 
                disabled:hover:bg-white disabled:hover:border-gray-200 disabled:hover:text-text-secondary
                transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-purple/20
                flex items-center justify-center"
            >
              <Icon name={icon} size={16} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}