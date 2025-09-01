import { ResponsiveBar } from "@nivo/bar";
import { useTheme } from "@mui/material";
import { tokens } from "../theme";
import { mockBarData as data } from "../data/mockData";
const Barchart =( {isDashboard=false} )=>{
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    return(
        <ResponsiveBar 
        data={data}
        theme={{
            axis :{
                domain:{
                    line:{
                        stroke: colors.gray[100]
                    }
                },
                legend:{
                    text:{
                        fill:colors.gray[100]
                    }
                },
                ticks:{
                    line:{
                        stroke:colors.gray[100],
                        strokeWidth:1
                    },
                    text:{
                        fill:colors.gray[100], 
                    }
                }
            },
            legends:{
                text:{
                    fill:colors.gray[100]
                }
            }
        }}
        keys={['hot dog', 'burger', 'sandwich', 'kebab', 'fries', 'donut']}
        indexBy="country"
        margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
        axisBottom={{ legend: isDashboard ?undefined:'State', legendOffset: 32 }}
        axisLeft={{ legend: isDashboard ?undefined:'Product', legendOffset: -40 }}
        enableLabel={false}
        labelSkipWidth={12}
        labelSkipHeight={12}
        axisTop={null}
        axisRight={null}
        defs={[
        {
          id: "dots",
          type: "patternDots",
          background: "inherit",
          color: "#38bcb2",
          size: 4,
          padding: 1,
          stagger: true,
        },
        {
          id: "lines",
          type: "patternLines",
          background: "inherit",
          color: "#eed312",
          rotation: -45,
          lineWidth: 6,
          spacing: 10,
        },
      ]}
      borderColor={{
        from: "color",
        modifiers: [["darker", "1.6"]],
      }}
      labelTextColor={{
        from: "color",
        modifiers: [["darker", 1.6]],
      }}
      legends={[
        {
          dataFrom: "keys",
          anchor: "bottom-right",
          direction: "column",
          justify: false,
          translateX: 120,
          translateY: 0,
          itemsSpacing: 2,
          itemWidth: 100,
          itemHeight: 20,
          itemDirection: "left-to-right",
          itemOpacity: 0.85,
          symbolSize: 20,
          effects: [
            {
              on: "hover",
              style: {
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
      role="application"
      barAriaLabel={function (e) {
        return e.id + ": " + e.formattedValue + " in country: " + e.indexValue;
      }}
        />
    )
}

export default Barchart;