import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getFilteredRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";

import { BsThreeDots } from "react-icons/bs";
import { BiSolidSortAlt } from 'react-icons/bi';
import { FaSortUp } from 'react-icons/fa';
import { FaSortDown } from 'react-icons/fa6';

import   { useState } from "react";
import Drop from "./Drop";

function BasicTable({ data, columns }) {

    const [open , setOpen] = useState(false)
    const [id , setId] = useState(null)
    function opendrop(e, key){
        e.stopPropagation();
        setOpen(!open) 
        setId(key)
    }

    document.addEventListener('click', ()=>{
        if(open){
            setOpen(false)
            setId(null)
        }
    });
    
  const table = useReactTable({
    data, // The data to be displayed in the table
    columns, // Column definitions
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    columnResizeMode: 'onChange',
    defaultColumn: {
    size: 200, //starting column size
    minSize: 50, //enforced during column resizing
    maxSize: 500, //enforced during column resizing
  },
  });

  return (
    <>
      <table className=" text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 overflow-auto" style={{width: table.getCenterTotalSize()}}>
        <thead className="text-xs bg-amber-200 text-gray-900 uppercase dark:text-gray-400">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th colSpan={header.colSpan} key={header.id} className="px-6 py-3 hover:cursor-col-resize text-(--primaey-navy)" style={{ width: `${header.getSize()}px` }} onDoubleClick ={() => header.column.resetSize()}
                          onMouseDown = {header.getResizeHandler()}
                          onTouchStart = {header.getResizeHandler()}>
                  {header.isPlaceholder
                    ? null
                    :  <div
                        className='flex justify-between hover:cursor-pointer'
                        onClick={header.column.getToggleSortingHandler()}
                        title={
                          header.column.getCanSort()
                            ? header.column.getNextSortingOrder() === 'asc'
                              ? 'Sort ascending'
                              : header.column.getNextSortingOrder() === 'desc'
                                ? 'Sort descending'
                                : 'Clear sort'
                            : undefined
                        }
                      >
                        <div >
                            {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        </div>
                        <div >
                            {header.column.getCanSort()?
                                header.column.getIsSorted() == 'asc'
                                ?<FaSortUp/>
                                :header.column.getIsSorted() == 'desc'?
                                <FaSortDown/>
                                :<BiSolidSortAlt/>
                            :undefined
                            }
                            
                        </div>
                        
                      </div>}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className= {cell.column.columnDef.accessorKey == 'name' ? 'prim_tr_text' : 'sec_tr_text' } style={{ width: `${cell.column.getSize()}px` }}>
                  {cell.column.columnDef.id == 'actions' ? <>
                    <BsThreeDots key={row.id} className='hover:cursor-pointer hover:text-red-500 ' onClick={(e)=>opendrop(e,row.id)} />
                    {row.id==id && open && <Drop/> }
                  </>
                   : flexRender(
                    cell.column.columnDef.cell, // Cell definition
                    cell.getContext() // Context for the cell
                  )
                  }
                  
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default BasicTable;





