import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  ColumnDef,
  createAngularTable,
  FlexRenderDirective,
  getCoreRowModel,
} from '@tanstack/angular-table';
import { ServiceFormErrorComponent } from '../../service/service-form-error/service-form-error.component';
import { NgComponentOutlet } from '@angular/common';
import { ButtonComponent } from '../../button/button.component';

type Person = {
  firstName: string;
  lastName: string;
  age: number;
  visits: number;
  status: string;
  progress: number;
};

const defaultData: Person[] = [
  {
    firstName: 'tanner',
    lastName: 'linsley',
    age: 24,
    visits: 100,
    status: 'In Relationship',
    progress: 50,
  },
  {
    firstName: 'tandy',
    lastName: 'miller',
    age: 40,
    visits: 40,
    status: 'Single',
    progress: 80,
  },
  {
    firstName: 'joe',
    lastName: 'dirte',
    age: 45,
    visits: 20,
    status: 'Complicated',
    progress: 10,
  },
];

// const defaultColumns: ColumnDef<Person>[] = [
//   {
//     accessorKey: 'firstName',
//     cell: (info) => info.getValue(),
//     footer: (info) => info.column.id,
//   },
//   {
//     accessorFn: (row) => row.lastName,
//     id: 'lastName',
//     cell: (info) => `<i>${info.getValue<string>()}</i>`,
//     header: () => `<span>Last Name</span>`,
//     footer: (info) => info.column.id,
//   },
//   {
//     accessorKey: 'age',
//     header: () => 'Age',
//     cell: (info) => ({
//       component: ServiceFormErrorComponent, // Specify the component
//       props: {
//         errorMessage: 'banka',
//       }, // Pass data as props
//     }),
//     footer: (info) => info.column.id,
//   },
//   {
//     accessorKey: 'visits',
//     header: () => `<span>Visits</span>`,
//     footer: (info) => info.column.id,
//   },
//   {
//     accessorKey: 'status',
//     header: 'Status',
//     footer: (info) => info.column.id,
//   },
//   {
//     accessorKey: 'progress',
//     header: 'Profile Progress',
//     cell: (info) => ({
//       component: ButtonComponent, // Specify the component
//       props: { rowData: 'banka', onButtonClick: this.handleAction.bind(this) }, // Pass data as props
//     }),
//     footer: (info) => info.column.id,
//   },
// ];

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [FlexRenderDirective, NgComponentOutlet],
  templateUrl: './tanstack-table.component.html',
  styleUrls: ['./tanstack-table.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TanstackTableComponent {
  data = signal<Person[]>(defaultData);

  defaultColumns: ColumnDef<Person>[] = [
    {
      accessorKey: 'firstName',
      cell: (info) => info.getValue(),
      footer: (info) => info.column.id,
    },
    {
      accessorFn: (row) => row.lastName,
      id: 'lastName',
      cell: (info) => `<i>${info.getValue<string>()}</i>`,
      header: () => `<span>Last Name</span>`,
      footer: (info) => info.column.id,
    },
    {
      accessorKey: 'age',
      header: () => 'Age',
      cell: (info) => ({
        component: ServiceFormErrorComponent, // Specify the component
        props: {
          errorMessage: 'banka',
        }, // Pass data as props
      }),
      footer: (info) => info.column.id,
    },
    {
      accessorKey: 'visits',
      header: () => `<span>Visits</span>`,
      footer: (info) => info.column.id,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      footer: (info) => info.column.id,
    },
    {
      accessorKey: 'progress',
      header: 'Profile Progress',
      cell: (info) => ({
        component: ButtonComponent, // Specify the component
        props: {
          rowData: info.row.original.progress,
          onButtonClick: this.handleAction.bind(this),
        }, // Pass data as props
      }),
      footer: (info) => info.column.id,
    },
  ];

  table = createAngularTable(() => ({
    data: this.data(),
    columns: this.defaultColumns,
    getCoreRowModel: getCoreRowModel(),
    debugTable: true,
  }));

  handleAction(banka: any) {
    console.log('hello', banka);
  }

  rerender() {
    this.data.set([...defaultData.sort(() => -1)]);
  }
}
