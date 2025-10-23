import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

export default function Favorites({ workouts = [], onToggleFavorite, onRemove }) {
  const favorites = workouts.filter((w) => w.isFavorite);

  return (
    <div style={{ padding: 32, paddingBottom: 88 }}>
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <p>No favorites yet. Mark a workout with the heart icon on the home page.</p>
      ) : (
        <Box sx={{ mt: 2, display: "grid", gap: 2 }}>
          {favorites.map((w) => (
            <Card key={w.id} variant="outlined">
              <CardContent>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>
                  {w.name} <span style={{ color: "#777" }}>({w.type})</span>
                </div>
                <div style={{ marginBottom: 6 }}>
                  {w.exercise} — {w.sets} sets × {w.reps} reps
                </div>
                <div style={{ fontSize: 13, color: "#666", marginBottom: 6 }}>
                  Added on: {w.createdAt}
                </div>

                <CardActions sx={{ p: 0, gap: 1 }}>
                  <IconButton
                    color={w.isFavorite ? "error" : "default"}
                    onClick={() => onToggleFavorite(w.id)}
                  >
                    {w.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>

                  <IconButton onClick={() => onRemove(w.id)}>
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
