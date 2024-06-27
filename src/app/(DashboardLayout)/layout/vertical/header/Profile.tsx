import React, { useState, useEffect } from "react";
import Link from "next/link";
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import useMediaQuery from '@mui/material/useMediaQuery';
import Menu from '@mui/material/Menu';
import Typography from '@mui/material/Typography';
import { Icon } from "@iconify/react";
import Cookies from 'js-cookie';
import { Stack } from "@mui/system";
import { useRouter } from 'next/navigation'
import { SyntheticEvent } from 'react';
import { useSelector } from "@/store/hooks";
import { RootState } from "../../../../../store/store";
import { useSSR } from "react-i18next";

const profile = [
  {
    href: "/forms/form-layout",
    title: "My Profile",
    subtitle: "Account Settings",
    icon: <Icon icon="solar:wallet-2-line-duotone" width="20" height="20" />,
    color: "primary",
  },
  // {
  //   href: "/apps/email",
  //   title: "My Inbox",
  //   subtitle: "Messages & Emails",
  //   icon: <Icon icon="solar:shield-minimalistic-line-duotone" width="20" height="20" />,
  //   color: "success",
  // },
  // {
  //   href: "/apps/notes",
  //   title: "My Tasks",
  //   subtitle: "To-do and Daily Tasks",
  //   icon: <Icon icon="solar:card-2-line-duotone" width="20" height="20" />,
  //   color: "error",
  // },
];
// function getUser() {
//   const user = 
//   if (user) {
//     try {
//       // Parse la chaîne JSON en un objet
//       const userObject = JSON.parse(user);
//       // Vérifie si l'objet a les propriétés firstName et lastName
//       if (userObject && userObject.firstName && userObject.lastName) {
//         return userObject;
//       }
//     } catch (error) {
//       console.error('Erreur lors de la conversion de la chaîne JSON en objet :', error);
//     }
//   }
//   // Retourne null si aucune information utilisateur valide n'est trouvée
//   return null;
// }





const Profile = () => {
  const router = useRouter();
  const firstname = useSelector((state => state.authReducer.firstname))
  const lastname = useSelector((state => state.authReducer.lastname))
  const [fistnameState, setfistnameState] = useState("")
  const [lastnameState, setlastnameState] = useState("")

  useEffect(() => {
    if (!firstname) return
    console.log('firstname', firstname);
    setfistnameState(firstname)
    setlastnameState(lastname)
  }, [firstname])

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    try {
      // Supprimer le token des cookies
      Cookies.remove('token');
      console.log('Token supprimé des cookies');
      // Rediriger vers la page de connexion ou une autre page appropriée
      router.push('/auth/login');
    } catch (error) {
      console.error('Erreur lors de la suppression du token des cookies', error);
    }
  }

  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up("lg"));

  const [anchorEl2, setAnchorEl2] = useState(null);
  const handleClick2 = (event: any) => {
    setAnchorEl2(event.currentTarget);
  };
  const handleClose2 = () => {
    setAnchorEl2(null);
  };

  return (
    <Box>
      <Button
        size="large"
        aria-label="show 11 new notifications"
        color="inherit"
        aria-controls="msgs-menu"
        aria-haspopup="true"
        sx={{
          ...(typeof anchorEl2 === "object" && {
            color: "primary.main",
          }),
          display: "flex",
          gap: 2,
        }}
        onClick={handleClick2}
      >
        <Avatar
          src={"/images/profile/user5.jpg"}
          alt={"ProfileImg"}
          sx={{
            width: 45,
            height: 45,
          }}
        />


              <div>
              {fistnameState ? (
                <>
                  <h4>Hello,{fistnameState} {lastnameState} </h4>
                </>
              ) : (
                <>
                  {/* Vous pouvez ajouter du contenu ici pour le cas où user n'est pas défini */}
                </>
              )
              }
            </div>

      </Button>
      {/* ------------------------------------------- */}
      {/* Message Dropdown */}
      {/* ------------------------------------------- */}
      <Menu
        id="msgs-menu"
        anchorEl={anchorEl2}
        keepMounted
        open={Boolean(anchorEl2)}
        onClose={handleClose2}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        sx={{
          "& .MuiMenu-paper": {
            width: "360px",
            p: 4,
          },
        }}
      >
        <Typography variant="h5">User Profile</Typography>
        <Stack direction="row" py={3} spacing={2} alignItems="center">
          <Avatar
            src={"/images/profile/user5.jpg"}
            alt={"ProfileImg"}
            sx={{ width: 95, height: 95 }}
          />
          <Box>
            
            <div>
              {fistnameState ? (
                <>
                  <h4>Hello,{fistnameState} {lastnameState} </h4>
                </>
              ) : (
                <>
                  {/* Vous pouvez ajouter du contenu ici pour le cas où user n'est pas défini */}
                </>
              )
              }
            </div>
          </Box>
        </Stack>
        <Divider />
        {profile.map((profile) => (
          <Box key={profile.title}>
            <Box sx={{ py: 2, px: 0 }} className="hover-text-primary">
              <Link href={profile.href}>
                <Stack direction="row" spacing={2}>
                  <Box
                    minWidth="45px"
                    height="45px"
                    bgcolor={profile.color + ".light"}
                    color={profile.color + ".main"}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >

                    {profile.icon}
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      color="textPrimary"
                      className="text-hover"
                      noWrap
                      sx={{
                        width: "240px",
                      }}
                    >
                      {profile.title}
                    </Typography>
                    <Typography
                      color="textSecondary"
                      variant="subtitle2"
                      sx={{
                        width: "240px",
                      }}
                      noWrap
                    >
                      {profile.subtitle}
                    </Typography>
                  </Box>
                </Stack>
              </Link>
            </Box>
          </Box>
        ))}
        <Box mt={2}>
          <Button
            //href="/auth/login"
            variant="contained"
            color="primary"
            fullWidth
            type="submit"
            style={{ backgroundColor: 'green' }}
            onClick={handleSubmit}

          >
            Log out
          </Button>
        </Box>
      </Menu>
    </Box>
  );
};

export default Profile;
