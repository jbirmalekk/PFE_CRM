import React, { useState, useEffect, ChangeEvent } from 'react';
import { alpha, useTheme } from '@mui/material/styles';
import { format } from 'date-fns';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Link from 'next/link';
import { visuallyHidden } from '@mui/utils';
import { useSelector, useDispatch } from '@/store/hooks';
import { fetchUsers } from '@/store/apps/user/UserSlice'; 
import CustomSwitch from '../../../forms/theme-elements/CustomSwitch';
import { IconDotsVertical,IconEdit , IconFilter, IconSearch, IconTrash } from '@tabler/icons-react';
import Button from '@mui/material/Button';
import { useRouter } from 'next/navigation'
import axios from 'axios';
type Order = 'asc' | 'desc';

function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function getComparator<Key extends keyof any>(order: Order, orderBy: Key) {
  return order === 'desc'
    ? (a: { [key in Key]: number | string }, b: { [key in Key]: number | string }) =>
      descendingComparator(a, b, orderBy)
    : (a: { [key in Key]: number | string }, b: { [key in Key]: number | string }) =>
      -descendingComparator(a, b, orderBy);
}

function stableSort<T>(array: T[] | undefined, comparator: (a: T, b: T) => number) {
  if (!array) {
    return [];
  }

  const stabilizedThis = array.map((el, index) => [el, index] as [T, number]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) {
      return order;
    }
    return a[1] - b[1];
  });

  return stabilizedThis.map((el) => el[0]);
}

interface HeadCell {
  disablePadding: boolean;
  id: string;
  label: string;
  numeric: boolean;
}

const headCells: readonly HeadCell[] = [
  // {
  //   id: '_id', 
  //   numeric: false,
  //   disablePadding: false,
  //   label: 'User ID', 
  // },
  {
    id: 'index', // Changer ici
    numeric: false,
    disablePadding: false,
    label: 'Index', // Étiquette du champ
  },
  {
    id: 'firstname',
    numeric: false,
    disablePadding: false,
    label: 'Firstname',
  },
  {
    id: 'lastname',
    numeric: false,
    disablePadding: false,
    label: 'Lastname',
  },
  {
    id: 'position',
    numeric: false,
    disablePadding: false,
    label: 'Position',
  },
  {
    id: 'email',
    numeric: false,
    disablePadding: false,
    label: 'E-mail',
  },
  {
   id: 'label',
   numeric: false,
   disablePadding: false,
   label: 'Groupe',
  },
  {
    id: 'Action',
    numeric: false,
    disablePadding: false,
    label: 'Action',
  },
  // Supprimez la colonne "Action" qui contient le bouton de suppression
];

interface EnhancedTableProps {
  onRequestSort: (event: MouseEvent<unknown>, property: any) => void;
  order: Order;
  orderBy: string;
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const { order, orderBy, onRequestSort } = props;
  const createSortHandler = (property: any) => (event: MouseEvent<unknown>) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

const UserTableList = () => {
  const router = useRouter(); 
  const [order, setOrder] = useState<Order>('asc');
  const [orderBy, setOrderBy] = useState<any>('firstname');
  const [page, setPage] = useState(0);
  const [dense, setDense] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [open, setOpen] = useState(false);
  const [userIdToDelete, setUserIdToDelete] = useState(''); 

  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);
  useEffect(() => {
    if (!users) return
    console.log('users', users)
  }, [users])
  //Fetch Users
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const resultAction = dispatch(fetchUsers())
        const result : any = await resultAction
      } catch (error) {
      }
    }
    fetchUser()
    // dispatch(fetchUsers());
  }, []);
  

  const handleEditUser = (userId: string) => {
    // Fonction de gestion de clic pour la mise à jour de l'utilisateur
    router.push(`/apps/user-profile2/update/${userId}`); // Naviguer vers la page de mise à jour de l'utilisateur avec l'ID en tant que paramètre
  };

  const handleOpen = (userId: string) => {
    setUserIdToDelete(userId);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleDeleteUser = () => {
    axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/delete/${userIdToDelete}`)
      .then(response => {
        console.log('Utilisateur supprimé avec succès');
        const updatedUsers = rows.filter((user: any) => user._id !== userIdToDelete);
        setRows(updatedUsers);
        handleClose();
      })
      .catch(error => {
        console.error('Erreur lors de la suppression de l\'utilisateur :', error);
        handleClose();
      });
  };

 
  const [rows, setRows] = useState<any>(users);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (users) {
      setRows(users);
    }
  }, [users]);

  const handleUserSearch = (event: ChangeEvent<HTMLInputElement>) => {
    const searchText = event.target.value.toLowerCase();
    const filteredUsers = users.filter((user) =>
      Object.values(user).some((value) => typeof value === 'string' && value.toLowerCase().includes(searchText))
    );
    setRows(filteredUsers);
    setSearch(event.target.value);

  };

  const handleRequestSort = (event: MouseEvent<unknown>, property: any) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleChangeDense = (event: ChangeEvent<HTMLInputElement>) => {
    setDense(event.target.checked);
  };

  const isSelected = (name: string) => selected.indexOf(name) !== -1;

  const theme = useTheme();
  const borderColor = theme.palette.divider;

  console.log('rows:', rows);

  return (
    <Box>
       <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Voulez-vous supprimer cet utilisateur ?"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Êtes-vous sûr de vouloir supprimer cet utilisateur ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Annuler
          </Button>
          <Button onClick={handleDeleteUser} color="primary" autoFocus>
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>
      <Box>
        <Toolbar
          sx={{
            pl: { sm: 2 },
            pr: { xs: 1, sm: 1 },
          }}
        >
          <Box sx={{ flex: '1 1 100%', display: 'flex', alignItems: 'center' }}>
            <TextField
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <IconSearch size="1.1rem" />
                  </InputAdornment>
                ),
              }}
              placeholder="Search Users"
              size="small"
              onChange={handleUserSearch}
              value={search}
              sx={{ mr: 3 }}
            />
            
            <Link href="/apps/user-profile2/addUser">
              <Button variant="contained" color="primary" style={{ backgroundColor: 'green' }}>
                Add User
              </Button>
             </Link>
          </Box>
          <Tooltip title="Filter list">
            <IconButton>
              <IconFilter size="1.2rem" />
            </IconButton>
          </Tooltip>
        </Toolbar>
        <Paper variant="outlined" sx={{ mx: 2, mt: 1, border: `1px solid ${borderColor}` }}>
          <TableContainer>
            <Table
              sx={{ minWidth: 750 }}
              aria-labelledby="tableTitle"
              size={dense ? 'small' : 'medium'}
            >
              <EnhancedTableHead
                order={order}
                orderBy={orderBy}
                onRequestSort={handleRequestSort}
              />
              <TableBody>
                {stableSort(rows, getComparator(order, orderBy))
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row: any, index) => {
                    return (
                      <TableRow
                        hover
                        role="checkbox"
                        tabIndex={-1}
                        key={row.firstname}
                      >
                       
                        {/* <TableCell>{row._id}</TableCell> */}
                        <TableCell>{index + 1}</TableCell> 
                        <TableCell>{row.firstname}</TableCell>
                        <TableCell>{row.lastname}</TableCell>
                        <TableCell>{row.position}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell>{row.groupes?.[0]?.label || 'No Group'}</TableCell>

                        <TableCell>
                          
                          <Tooltip title="Edit">
                              <IconButton size="small" onClick={() => handleEditUser(row._id)}> 
                                <IconEdit  size="1.1rem" />
                              </IconButton>
                          </Tooltip>
                          
                          <Tooltip title="Delete">
                          <IconButton size="small"onClick={() => handleOpen(row._id)}>
                             <IconTrash size="1.1rem" />
                          </IconButton>
                         </Tooltip>
                         </TableCell>
                      </TableRow>
                    );
                  })}
                {rows && rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      No users found
                    </TableCell>
                  </TableRow>
                )}
                {rows && rows.length > 0  && (
                  <TableRow
                    style={{
                      height: (dense ? 33 : 53) ,
                    }}
                  >
                    <TableCell colSpan={6} />
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={rows && rows.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
        <Box ml={2}>
          <FormControlLabel
            control={<CustomSwitch checked={dense} onChange={handleChangeDense} />}
            label="Dense padding"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default UserTableList;
