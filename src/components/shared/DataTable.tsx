import React from 'react'
import { 
  useReactTable, 
  getCoreRowModel, 
  getPaginationRowModel,
  flexRender,
  ColumnDef,
  getSortedRowModel,
  SortingState
} from '@tanstack/react-table'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { EmptyState } from '../ui/EmptyState'

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  isLoading?: boolean
  searchQuery?: string // Optionnel, pour passer une props de recherche si filtrage global
  emptyTitle?: string
  emptyDesc?: string
}

export function DataTable<TData, TValue>({
  columns,
  data,
  isLoading = false,
  emptyTitle = 'Aucune donnée',
  emptyDesc = 'Il n\'y a aucune donnée à afficher pour le moment.'
}: DataTableProps<TData, TValue>) {
  
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
    // Utile si on veut personnaliser la taille des pages, on laisse la config par defaut (10)
  })

  // Affichage en cours de chargement (délégué au parent via un Skeleton, mais on protège ici)
  if (isLoading && data.length === 0) {
    return (
      <div className="p-8 text-center text-muted-color">
        <span className="animate-pulse">Chargement des données...</span>
      </div>
    )
  }

  // Si pas de données
  if (!isLoading && data.length === 0) {
    return (
      <div className="py-8 bg-surface rounded-2xl border border-theme">
        <EmptyState title={emptyTitle} description={emptyDesc} />
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-2xl border border-theme shadow-sm overflow-hidden flex flex-col">
      {/* Table Wrapper */}
      <div className="table-wrap flex-1">
        <table className="table">
          <thead className="bg-gray-50/50 dark:bg-gray-800/20">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <th 
                      key={header.id} 
                      colSpan={header.colSpan}
                      className={header.column.getCanSort() ? 'cursor-pointer select-none group' : ''}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {header.isPlaceholder ? null : (
                        <div className="flex items-center gap-2">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          
                          {/* Sort icons */}
                          {header.column.getCanSort() && (
                            <span className="shrink-0 text-muted-color opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center">
                              {{
                                asc: <ArrowUp size={14} className="opacity-100 text-primary-500" />,
                                desc: <ArrowDown size={14} className="opacity-100 text-primary-500" />,
                              }[header.column.getIsSorted() as string] ?? (
                                <ArrowUpDown size={14} />
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {table.getPageCount() > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-theme bg-gray-50/30 dark:bg-gray-900/10">
          <div className="text-sm text-muted-color">
            Page <span className="font-semibold text-primary-color">{table.getState().pagination.pageIndex + 1}</span> sur{' '}
            <span className="font-semibold text-primary-color">{table.getPageCount()}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              className="p-1.5 rounded-lg text-secondary-color hover:bg-gray-200 dark:hover:bg-gray-800 disabled:opacity-30 disabled:hover:bg-transparent"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronsLeft size={18} />
            </button>
            <button
              className="p-1.5 rounded-lg text-secondary-color hover:bg-gray-200 dark:hover:bg-gray-800 disabled:opacity-30 disabled:hover:bg-transparent"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="p-1.5 rounded-lg text-secondary-color hover:bg-gray-200 dark:hover:bg-gray-800 disabled:opacity-30 disabled:hover:bg-transparent"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRight size={18} />
            </button>
            <button
              className="p-1.5 rounded-lg text-secondary-color hover:bg-gray-200 dark:hover:bg-gray-800 disabled:opacity-30 disabled:hover:bg-transparent"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <ChevronsRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
