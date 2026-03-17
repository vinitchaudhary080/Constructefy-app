import { StyleSheet, View } from 'react-native';

const rows = [
  ['#FF7A00', '#F2C94C'],
  ['#FF5C39', '#2F80ED'],
  ['#00A86B', '#2D9CDB'],
];

export const BrandMark = () => {
  return (
    <View style={styles.wrapper}>
      {rows.map((row, rowIndex) => (
        <View key={`row-${rowIndex}`} style={styles.row}>
          {row.map((color, colorIndex) => (
            <View
              key={`${color}-${colorIndex}`}
              style={[
                styles.segment,
                {
                  backgroundColor: color,
                },
              ]}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 4,
  },
  segment: {
    borderRadius: 999,
    height: 4,
    width: 11,
  },
  wrapper: {
    gap: 4,
  },
});
