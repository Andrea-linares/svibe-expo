import { useTema } from "@/contexts/ThemeContext";
import { formatearEntrada } from "@/lib/precio";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

/* ---------------------------------------------------------------------------
 * Tarjeta de lugar de ancho completo (Inicio: "Lugares imprescindibles";
 * Oculto: "Lugares ocultos"). Al tocarla abre el detalle del hito.
 * Borde de 1 px y sin elevation: en Android, elevation + borderRadius deja
 * líneas grises en las esquinas.
 * ------------------------------------------------------------------------- */

export type LugarTarjeta = {
  id: string;
  nombre: string;
  direccion_referencia: string | null;
  // Opcional: las pantallas que no consultan el precio no lo muestran
  precio?: number | null;
  hito_imagenes: { url: string; orden: number }[] | null;
};

// true si el lugar tiene al menos una foto
export function tieneImagen(hito: Pick<LugarTarjeta, "hito_imagenes">) {
  return !!hito.hito_imagenes && hito.hito_imagenes.length > 0;
}

// Imagen principal del lugar (la de menor orden) o, si no tiene fotos, el
// logo de SVibe (antes salía el logo de React de la plantilla). El logo se
// muestra con resizeMode "contain" para que no se recorte.
export function obtenerImagenPrincipal(hito: Pick<LugarTarjeta, "hito_imagenes">) {
  if (hito.hito_imagenes && hito.hito_imagenes.length > 0) {
    const ordenadas = [...hito.hito_imagenes].sort((a, b) => a.orden - b.orden);

    return {
      uri: ordenadas[0].url,
    };
  }

  return require("@/assets/images/logo.png");
}

export default function TarjetaLugar({ hito }: Readonly<{ hito: LugarTarjeta }>) {
  const { colores } = useTema();
  // undefined = la pantalla no consultó el precio (p. ej. Oculto): no se muestra
  const precio =
    hito.precio === undefined ? null : formatearEntrada(hito.precio);

  return (
    <TouchableOpacity
      style={[
        styles.cardLugar,
        { backgroundColor: colores.tarjeta, borderColor: colores.borde },
      ]}
      activeOpacity={0.85}
      onPress={() => router.push(`/hito/${hito.id}`)}
    >
      <Image
        source={obtenerImagenPrincipal(hito)}
        style={[
          styles.imagenLugar,
          !tieneImagen(hito) && { backgroundColor: colores.fondo },
        ]}
        resizeMode={tieneImagen(hito) ? "cover" : "contain"}
      />

      <View style={styles.infoLugar}>
        <Text
          style={[styles.nombreLugar, { color: colores.texto }]}
          numberOfLines={1}
        >
          {hito.nombre}
        </Text>

        {hito.direccion_referencia && (
          <Text
            style={[styles.ubicacionLugar, { color: colores.textoSecundario }]}
            numberOfLines={1}
          >
            📍 {hito.direccion_referencia}
          </Text>
        )}

        {precio && (
          <Text
            style={[
              styles.precioLugar,
              hito.precio === null && { color: colores.textoSecundario },
            ]}
          >
            {precio}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardLugar: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
  },

  imagenLugar: {
    width: "100%",
    height: 180,
  },

  infoLugar: {
    paddingTop: 14,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  nombreLugar: {
    fontSize: 19,
    fontWeight: "700",
  },

  ubicacionLugar: {
    fontSize: 15,
    marginTop: 4,
  },

  precioLugar: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2196F3",
    marginTop: 6,
  },
});
