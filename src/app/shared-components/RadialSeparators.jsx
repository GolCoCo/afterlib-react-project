import React from "react";
import _ from "lodash";

function Separator(props) {
  return (
    <div
      style={{
        position: "absolute",
        height: "100%",
        transform: `rotate(${props.turns}turn)`
      }}
    >
      <div style={{
        width: "6px",
        height: `${10}%`,
        background: props.isColor ? props.color : "#DADADA",
        borderRadius: "6px"
      }} />
    </div>
  );
}

function RadialSeparators(props) {
  const turns = 1 / props.count;
  const progress = Math.ceil(props.value / 12.5);
  const progressColor = props.value >= 80 ? '#15B725' : '#EE8F0A';
  return _.range(props.count).map(index => (
    <Separator turns={index * turns} color={progressColor} isColor={progress > index} />
  ));
}

export default RadialSeparators;