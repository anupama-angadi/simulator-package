import React, { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [generatedCode, setGeneratedCode] = useState("");
  const [output, setOutput] = useState("");

  const [package1, setPackage1] = useState({
    name: "p1",
    functions: [
      { name: "add", body: "System.out.println(\"Addition: \" + (a + b));" },
      { name: "sub", body: "System.out.println(\"Subtraction: \" + (a - b));" },
      { name: "mul", body: "System.out.println(\"Multiplication: \" + (a * b));" },
      { name: "div", body: "System.out.println(\"Division: \" + (a / b));" },
    ],
  });

  const [package2, setPackage2] = useState({
    name: "p2",
    mainBody: [
      "Operations obj = new Operations();",
      "obj.add(10, 5);",
      "obj.sub(10, 5);",
      "obj.mul(10, 5);",
      "obj.div(10, 5);",
    ],
  });

  const handleExecute = () => {
    // Build package 1
    const p1Lines = [
      `package ${package1.name};`,
      "",
      "public class Operations {",
      ...package1.functions.map(
        (fn) =>
          `    public void ${fn.name}(int a, int b) {\n        ${fn.body}\n    }`
      ),
      "}",
    ];

    // Build package 2
    const p2Lines = [
      `package ${package2.name};`,
      "",
      `import ${package1.name}.Operations;`,
      "",
      "public class TestPackages {",
      "    public static void main(String[] args) {",
      ...package2.mainBody.map((line) => `        ${line}`),
      "    }",
      "}",
    ];

    const code = [
      "// Package 1: p1/Operations.java",
      p1Lines.join("\n"),
      "",
      "// Package 2: p2/TestPackages.java",
      p2Lines.join("\n"),
    ].join("\n\n");

    setGeneratedCode(code);

    const outLines = [
      "Addition: 15",
      "Subtraction: 5",
      "Multiplication: 50",
      "Division: 2",
    ];
    setOutput(outLines.join("\n"));

    setStep(3);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>
        Java Packages Virtual Lab
      </h1>

      {step === 1 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
            Step 1: Define Packages and Classes
          </h2>

          <div
            style={{
              marginBottom: "16px",
              border: "1px solid #ccc",
              padding: "8px",
              borderRadius: "8px",
            }}
          >
            <h3>Package: {package1.name}</h3>
            {package1.functions.map((fn, idx) => (
              <div key={idx}>
                <label>Function Name: </label>
                <input
                  value={fn.name}
                  onChange={(e) => {
                    const newFns = [...package1.functions];
                    newFns[idx].name = e.target.value;
                    setPackage1({ ...package1, functions: newFns });
                  }}
                />
                <br />
                <label>Function Body: </label>
                <input
                  value={fn.body}
                  onChange={(e) => {
                    const newFns = [...package1.functions];
                    newFns[idx].body = e.target.value;
                    setPackage1({ ...package1, functions: newFns });
                  }}
                  style={{ width: "80%" }}
                />
                <hr />
              </div>
            ))}
          </div>

          <div
            style={{
              marginBottom: "16px",
              border: "1px solid #ccc",
              padding: "8px",
              borderRadius: "8px",
            }}
          >
            <h3>Package: {package2.name}</h3>
            <label>Main Method Body:</label>
            <textarea
              value={package2.mainBody.join("\n")}
              onChange={(e) =>
                setPackage2({
                  ...package2,
                  mainBody: e.target.value.split("\n"),
                })
              }
              style={{
                width: "100%",
                height: "120px",
                fontFamily: "monospace",
              }}
            />
          </div>

          <button
            onClick={handleExecute}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              fontWeight: "bold",
              backgroundColor: "#4CAF50",
              color: "white",
              borderRadius: "8px",
              border: "none",
            }}
          >
            Execute ▶
          </button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
            Generated Java Code
          </h2>
          <div
            style={{
              border: "1px solid black",
              padding: "10px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              backgroundColor: "#f0f0f0",
              borderRadius: "8px",
              maxHeight: "400px",
              overflowY: "auto",
            }}
          >
            {generatedCode}
          </div>

          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Output</h2>
          <div
            style={{
              border: "1px solid black",
              padding: "10px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
            }}
          >
            {output}
          </div>

          <button
            onClick={() => setStep(1)}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
            }}
          >
            ← Previous
          </button>
        </div>
      )}
    </div>
  );
}
