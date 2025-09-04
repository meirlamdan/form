import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Paper,
} from '@mui/material'

import Analytics from './Analytics.jsx'

const columns = {
  name: 'Name',
  email: 'Email',
  birthdate: 'Birthdate',
  gender: 'Gender',
  country: 'Country'
}

const formatDate = date => new Date(date).toLocaleDateString('en-GB')

export default function DevelopersTable ({ rows = [], analytics, isLoading }) {
  return (
    <TableContainer className='table-container' component={Paper}>
      {analytics?.count && <Analytics analytics={analytics} />}
      <Table size='small'>
        <TableHead>
          <TableRow>
            {Object.keys(columns).map(column => (
              <TableCell
                key={column}
                sx={{
                  fontWeight: 'bold'
                }}
              >
                {columns[column]}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length ? (
            rows.map(row => (
              <TableRow
                key={row.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                {Object.keys(columns).map(column => (
                  <TableCell key={column}>
                    {column === 'birthdate'
                      ? formatDate(row[column])
                      : row[column]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} sx={{ textAlign: 'center' }}>
                {isLoading ? (
                  <CircularProgress color='inherit' size={20} />
                ) : (
                  'No data'
                )}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
