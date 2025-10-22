import { useEffect, useMemo, useState  } from "react";
import Chip from "./sub-components/Chip";

import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getSortedRowModel,
} from "@tanstack/react-table";

import { BsThreeDots } from "react-icons/bs";
import { BiSolidSortAlt } from 'react-icons/bi';
import { FaSortUp } from 'react-icons/fa';
import { FaSortDown } from 'react-icons/fa6';

import Drop from './sub-components/Drop'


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
    <div className="overflow-y-auto w-full">
      <table className="min-w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 overflow-auto" >
        <thead className="text-xs text-gray-900 uppercase dark:text-gray-400">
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
    </div>
  );
}


export default function Transactions({transactions}) {


  const columns = useMemo(
    () => [
      {
        accessorKey: "description", // Accessor key for the "name" field from data object
        header: "Name",
        size: 270,  // Column header
      },
      {
        accessorKey: "createdat",
        header: "Date",
        cell: cell => cell.getValue().substring(0,10),
        sortingFn: 'datetime',
        size: 270, 
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({cell})=> <Chip category={cell.getValue()}/>,
        size: 270, 
      },
      {
        accessorKey: "amount",
        header: "Amount",
        size: 270, 
      },
      {
        id: "actions",
        enableSorting: false,
        header: undefined,
        size: 70, 
      },
    ],
    []
  );



  return <>
    <BasicTable data={transactions} columns={columns} />
  </>;


}