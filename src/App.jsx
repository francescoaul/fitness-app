import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Favorites from "./pages/Favorites.jsx";
import AddHomeIcon from "@mui/icons-material/AddHome";
import AddchartIcon from "@mui/icons-material/Addchart";
import SearchBar from "./components/SearchBar.jsx";
import FitnessCenterOutlined from "@mui/icons-material/FitnessCenterOutlined";
import Select from "@mui/material/Select";   
import JoySelect from "@mui/joy/Select";      
import Option from "@mui/joy/Option";
import Chip from "@mui/joy/Chip";
import JoyButton from "@mui/joy/Button";
import JoyFormControl from "@mui/joy/FormControl";
import JoyFormLabel from "@mui/joy/FormLabel";
import JoyInput from "@mui/joy/Input";
import Modal from "@mui/joy/Modal";
import ModalDialog from "@mui/joy/ModalDialog";
import DialogTitle from "@mui/joy/DialogTitle";
import DialogContent from "@mui/joy/DialogContent";
import JoyStack from "@mui/joy/Stack";

function HomePage({
  workouts,
  name,
  setName,
  type,
  setType,
  exercise,
  setExercise,
  sets,
  setSets,
  reps,
  setReps,
  addWorkout,
  toggleFavoriteById,
  removeWorkout,
  filterType,
  setFilterType,
  search,
  setSearch,
  editName,
  // setEditName,
  // editWorkout,
  tempEdit,
  setTempEdit,
  startEdit,
  cancelEdit,
  saveEdit,
}) {
  const visibleWorkouts = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = workouts;

    if (filterType && filterType !== "All") {
      list = list.filter(
        (w) => (w.type || "").toLowerCase() === filterType.toLowerCase()
      );
    }

    if (!q) return list;

    if (q.length === 1) {
      return list.filter((w) => (w.name || "").toLowerCase().startsWith(q));
    }

    return list.filter(
      (w) =>
        (w.name || "").toLowerCase().includes(q) ||
        (w.exercise || "").toLowerCase().includes(q) ||
        (w.type || "").toLowerCase().includes(q)
    );
  }, [workouts, filterType, search]);

  return (
    <div style={{ padding: 32, paddingBottom: 88 }}>
      <h1>Add Workout</h1>

      {/* Add Workout Form */}
      <Box
        component="form"
        sx={{
          "& > :not(style)": { m: 1, width: "25ch" },
          display: "flex",
          flexWrap: "wrap",
        }}
        noValidate
        autoComplete="off"
      >
        <TextField
          label="Name"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <FormControl sx={{ m: 1, width: "25ch" }}>
          <InputLabel id="type-label">Type</InputLabel>
          <Select
            labelId="type-label"
            id="type"
            value={type}
            label="Type"
            onChange={(e) => setType(e.target.value)}
          >
            {["Cardio", "Strength", "Flexibility", "Balance"].map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        
        <Box sx={{ m: 1, width: "25ch" }}>
          <JoySelect
            placeholder="Exercise"
            value={exercise}
            onChange={(_, val) => setExercise(val ?? "")}
            startDecorator={<FitnessCenterOutlined />}
            endDecorator={
              <Chip size="sm" color="primary" variant="soft">
                {exercise ? "✔" : `+${["Running", "Squats", "Bench Press", "Yoga"].length}`}
              </Chip>
            }
            sx={{
              "--Select-radius": "8px",
              "--Select-minHeight": "56px",
              "--Select-paddingInline": "12px",
              width: "25ch",
              bgcolor: "#fff",
            }}
          >
            <Option value="Running">Running</Option>
            <Option value="Squats">Squats</Option>
            <Option value="Bench Press">Bench Press</Option>
            <Option value="Yoga">Yoga</Option>
          </JoySelect>
        </Box>

   <FormControl
       sx={{
        '&&': {                   
          m: { xs: 0.5, sm: 1 },
          width: { xs: 80, sm: '20ch' },
          flex: '0 0 auto',
    },
  }}
    >
  <InputLabel id="sets-label">Sets</InputLabel>
  <Select
    labelId="sets-label"
    id="sets"
    value={sets}
    label="Sets"
    onChange={(e) => setSets(Number(e.target.value))}
  >
    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
      <MenuItem key={n} value={n}>
        {n}
      </MenuItem>
    ))}
  </Select>
</FormControl>

<FormControl
   sx={{
    '&&': {                    
      m: { xs: 0.5, sm: 1 },
      width: { xs: 80, sm: '20ch' },   
      flex: '0 0 auto',
    },
  }}
>
  <InputLabel id="reps-label">Reps</InputLabel>
  <Select
    labelId="reps-label"
    id="reps"
    value={reps}
    label="Reps"
    onChange={(e) => setReps(Number(e.target.value))}
  >
    
    {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => (
      <MenuItem key={n} value={n}>
        {n}
      </MenuItem>
    ))}
  </Select>
</FormControl>



      </Box>

      {/* Add button */}
      <Button variant="contained" sx={{ mt: 2 }} onClick={addWorkout}>
        Add
      </Button>

      {/* Search + Filter Row */}
      <Box
        sx={{
          mt: 4,
          mb: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box sx={{ flex: "1 1 360px", maxWidth: 560 }}>
          <SearchBar
            placeholder="Search workouts"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>

        <FormControl sx={{ width: "25ch", minWidth: 180 }}>
          <InputLabel id="filter-type-label">Filter by Type</InputLabel>
          <Select
            labelId="filter-type-label"
            id="filter-type"
            value={filterType || "All"}
            label="Filter by Type"
            onChange={(e) => setFilterType(e.target.value)}
          >
            {["All", "Cardio", "Strength", "Flexibility", "Balance"].map(
              (opt) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              )
            )}
          </Select>
        </FormControl>
      </Box>

      {/* Count */}
      <div style={{ color: "#666", fontSize: 14, marginTop: 8 }}>
        Showing {visibleWorkouts.length} of {workouts.length}
      </div>

      {/* Workouts */}
      <h2>Workouts</h2>
      {visibleWorkouts.length > 0 && (
        <Box sx={{ mt: 3, display: "grid", gap: 2 }}>
          {visibleWorkouts.map((w) => (
            <Card key={w.id} variant="outlined">
              <CardContent>
                <div style={{ marginBottom: 8 }}>
                  {editName === w.id ? (
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 120px 120px",
                        gap: 1,
                        alignItems: "center",
                      }}
                    >
                      <TextField
                        size="small"
                        label="Name"
                        value={tempEdit?.name ?? ""}
                        onChange={(e) =>
                          setTempEdit({ ...tempEdit, name: e.target.value })
                        }
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      />
                      <TextField
                        size="small"
                        label="Exercise"
                        value={tempEdit?.exercise ?? ""}
                        onChange={(e) =>
                          setTempEdit({ ...tempEdit, exercise: e.target.value })
                        }
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      />
                      <TextField
                        size="small"
                        type="number"
                        label="Sets"
                        value={tempEdit?.sets ?? 0}
                        onChange={(e) =>
                          setTempEdit({ ...tempEdit, sets: e.target.value })
                        }
                        inputProps={{ min: 0 }}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      />
                      <TextField
                        size="small"
                        type="number"
                        label="Reps"
                        value={tempEdit?.reps ?? 0}
                        onChange={(e) =>
                          setTempEdit({ ...tempEdit, reps: e.target.value })
                        }
                        inputProps={{ min: 0 }}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      />

                      <Box
                        sx={{
                          gridColumn: "1 / -1",
                          display: "flex",
                          gap: 1,
                          mt: 1,
                        }}
                      >
                        <Button
                          size="small"
                          variant="contained"
                          onClick={saveEdit}
                        >
                          Done
                        </Button>
                        <Button
                          size="small"
                          variant="text"
                          onClick={cancelEdit}
                        >
                          Cancel
                        </Button>
                      </Box>
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      <strong>{w.name}</strong>
                      <span style={{ color: "#777" }}>({w.type})</span>
                      <span>• {w.exercise}</span>
                      <span>
                        • {w.sets} sets × {w.reps} reps
                      </span>
                      <Button
                        variant="text"
                        size="small"
                        onClick={() => startEdit(w)}
                        sx={{ ml: 1 }}
                      >
                        Edit
                      </Button>
                    </Box>
                  )}
                </div>

                <div style={{ fontSize: 13, color: "#666", marginBottom: 6 }}>
                  Added on: {w.createdAt}
                </div>

                <CardActions sx={{ p: 0, gap: 1 }}>
                  <IconButton
                    color={w.isFavorite ? "error" : "default"}
                    onClick={() => toggleFavoriteById(w.id)}
                  >
                    {w.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                  <IconButton onClick={() => removeWorkout(w.id)}>
                    <DeleteForeverIcon />
                  </IconButton>
                </CardActions>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </div>
  );
}

export default function App() {
  const [workouts, setWorkouts] = React.useState([]);
  const [name, setName] = React.useState("");
  const [type, setType] = React.useState("");
  const [exercise, setExercise] = React.useState("");
  const [sets, setSets] = React.useState(1);
  const [reps, setReps] = React.useState(1);
  const [value, setValue] = React.useState(0);
  const [filterType, setFilterType] = React.useState("");
  const [search, setSearch] = React.useState("");
  const [editName, setEditName] = React.useState("");
  const [tempEdit, setTempEdit] = React.useState(null);

  // --- Edit helpers ---
  function startEdit(w) {
    setEditName(w.id);
    setTempEdit({
      id: w.id,
      name: w.name,
      exercise: w.exercise,
      sets: w.sets,
      reps: w.reps,
    });
  }

  function cancelEdit() {
    setEditName("");
    setTempEdit(null);
  }

  function saveEdit() {
    if (tempEdit) {
      editWorkout(
        tempEdit.id,
        tempEdit.name,
        tempEdit.exercise,
        tempEdit.sets,
        tempEdit.reps
      );
    }
    cancelEdit();
  }

  const addWorkout = () => {
    if (!name.trim() && !type.trim() && !exercise.trim()) return;

    const now = new Date();
    const newWorkout = {
      id: Date.now(),
      name,
      type,
      exercise,
      sets,
      reps,
      isFavorite: false,
      createdAt: now.toLocaleString(),
    };
    setWorkouts((prev) => [newWorkout, ...prev]);
    setName("");
    setType("");
    setExercise("");
    setSets(1);
    setReps(1);
  };

  function removeWorkout(id) {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  }

  function toggleFavoriteById(id) {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isFavorite: !w.isFavorite } : w))
    );
  }

  function editWorkout(id, newName, newExercise, newSets, newReps) {
    setWorkouts((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              name: newName ?? w.name,
              exercise: newExercise ?? w.exercise,
              sets: newSets !== undefined ? Number(newSets) : w.sets,
              reps: newReps !== undefined ? Number(newReps) : w.reps,
            }
          : w
      )
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              workouts={workouts}
              name={name}
              setName={setName}
              type={type}
              setType={setType}
              exercise={exercise}
              setExercise={setExercise}
              sets={sets}
              setSets={setSets}
              reps={reps}
              setReps={setReps}
              addWorkout={addWorkout}
              toggleFavoriteById={toggleFavoriteById}
              removeWorkout={removeWorkout}
              filterType={filterType}
              setFilterType={setFilterType}
              search={search}
              setSearch={setSearch}
              editName={editName}
              setEditName={setEditName}
              editWorkout={editWorkout}
              tempEdit={tempEdit}
              setTempEdit={setTempEdit}
              startEdit={startEdit}
              cancelEdit={cancelEdit}
              saveEdit={saveEdit}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              workouts={workouts}
              onToggleFavorite={toggleFavoriteById}
              onRemove={removeWorkout}
            />
          }
        />
      </Routes>
      
{/* Floating Pill Bottom Navigation (fixed, centered, non-blocking outside) */}
<Box
  sx={{
    position: "fixed",               // fixed to viewport
    left: "50%",
    bottom: "calc(16px + env(safe-area-inset-bottom))",
    transform: "translateX(-50%)",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    pointerEvents: "none",           // clicks pass through outside the pill
    zIndex: 1300,                    // above cards
  }}
>
  <Box
    sx={{
      width: "92%",
      maxWidth: 480,
      borderRadius: 9999,
      bgcolor: "#fff",
      boxShadow: "0 6px 24px rgba(0,0,0,.18)",
      overflow: "hidden",
      pointerEvents: "auto",         // clicks inside the pill
    }}
  >
    <BottomNavigation
      showLabels
      value={value}
      onChange={(e, newValue) => setValue(newValue)}
      sx={{
        borderRadius: 9999,
        bgcolor: "transparent",
        py: 0.5,
        "& .Mui-selected": { color: "#1976d2" },
      }}
    >
      <BottomNavigationAction label="Home" icon={<AddHomeIcon />} component={Link} to="/" />
      <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} component={Link} to="/favorites" />
      <BottomNavigationAction label="Stats" icon={<AddchartIcon />} />
    </BottomNavigation>
  </Box>
</Box>

    </BrowserRouter>
  );
}
