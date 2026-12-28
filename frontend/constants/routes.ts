type Route = {
  home: string;
  team: string;
  admin: string;
  adminLogin: string;
  adminRegister: string;
  adminMembers: string;
  adminMemberCreate: string;
  api: string;
  contacts: string;
};

export const routes: Route = {
  home: "/",
  team: "/team",
  admin: "/admin",
  adminLogin: "/admin/login",
  adminRegister: "/admin/register",
  adminMembers: "/admin/members",
  adminMemberCreate: "/admin/members/create",
  api: "/api/docs",
  contacts: "/contacts",
};
