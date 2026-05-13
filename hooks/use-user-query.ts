import { UserService } from "@/services/user-service";
import { useQuery } from "@tanstack/react-query";

export const USER_KEYS = {
  userList: ["user", "list"] as const,
};

export const useUserListQuery = (formData: any) =>
  useQuery({
    queryKey: [...USER_KEYS.userList, formData],
    queryFn: () => UserService.getUserList({ params: formData }),
    placeholderData: (previousData: any) => previousData,
  });
