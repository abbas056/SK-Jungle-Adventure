import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchEventRecordsTab2, fetchWinnersDataTab2, fetchTalentGameTab2 } from "../api/tab2Api";

// Talent Game Tab 2
export const useTalentGameTab2 = () => {
  const queryClient = useQueryClient();

  const { mutate, data, isPending, isError, error } = useMutation({
    mutationFn: ({ playCount, requestHeader }) => fetchTalentGameTab2(playCount, requestHeader),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["talentGameTab2"] });
      // Refetching the Query after the game Update
      queryClient.invalidateQueries({ queryKey: ["winnersDataTab2"] });
      queryClient.invalidateQueries({ queryKey: ["eventInfo"] });
      // The Component is unmounted, so need to remove the cached data
      queryClient.removeQueries({ queryKey: ["eventRecordsTab2"] });
    },
  });
  return {
    mutate,
    data,
    isLoading: isPending,
    isError,
    error,
  };
};

// Event Records Tab 2 Query
export const useEventRecordsTab2 = (userId, pageNumber = 1) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["eventRecordsTab2", userId, pageNumber],
    queryFn: () => fetchEventRecordsTab2(userId, pageNumber),
  });
  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Event Winners Tab 2 Query
export const useWinnersDataTab2 = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["winnersDataTab2"],
    queryFn: () => fetchWinnersDataTab2(),
  });
  return {
    data,
    isLoading,
    isError,
    error,
  };
};
