import { RouterProvider } from "react-router-dom";
import router from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./config/reactQuery";

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <RouterProvider router={router}>
        </RouterProvider>
        <div className="z-50">
          <Toaster position="top-right" />
        </div>
      </div>
    </QueryClientProvider>
  );
};

export default App;