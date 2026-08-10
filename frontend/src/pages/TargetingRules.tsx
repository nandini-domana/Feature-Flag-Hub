import { useEffect, useState } from "react";

export default function TargetingRules() {
  const [rules, setRules] = useState<any[]>([]);
  const [condition, setCondition] = useState("");
  const [value, setValue] = useState("");

  const flagId = 1;

  const [enabled, setEnabled] = useState(true);
  const [priority, setPriority] = useState(1);


  const loadRules = () => {
    fetch(`http://127.0.0.1:8000/feature-flags/${flagId}/rules`)
      .then(res => res.json())
      .then(data => setRules(data));
  };

  useEffect(() => {
    loadRules();
  }, []);

  const addRule = () => {
    fetch(`http://127.0.0.1:8000/feature-flags/${flagId}/rules`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        condition,
        value,
        enabled,
        priority,
      }),
    })
      .then(res => res.json())
      .then(() => {
        setCondition("");
        setValue("");
        setPriority(1);
        setEnabled(true);
        loadRules();
      });
  };
  

  const deleteRule = (ruleId: number) => {
  fetch(`http://127.0.0.1:8000/feature-flags/rules/${ruleId}`, {
    method: "DELETE",
  })
    .then(() => loadRules());
};



const updateRule = (ruleId: number) => {
  fetch(`http://127.0.0.1:8000/feature-flags/rules/${ruleId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      condition,
      value,
      enabled,
      priority,
    }),
  })
    .then(() => loadRules());
};

  return (
    <div>
      <h1>Targeting Rules</h1>

      <select
  value={condition}
  onChange={(e) => setCondition(e.target.value)}
>
  <option value="">Select Condition</option>
  <option value="country">Country</option>
  <option value="user">User</option>
  <option value="group">Group</option>
  <option value="percentage">Percentage Rollout</option>
</select>

      <input
        placeholder="Value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

<label>
  <input
    type="checkbox"
    checked={enabled}
    onChange={(e) => setEnabled(e.target.checked)}
  />
  Enable Rule
</label>

<input
  type="number"
  placeholder="Priority"
  value={priority}
  onChange={(e) => setPriority(Number(e.target.value))}
/>



      <button onClick={addRule}>
        Add Rule
      </button>

      <h2>Rules</h2>

      {rules.map((rule) => (
  <div key={rule.id}>
<p>
 Condition: {rule.rule.condition} <br/>
 Value: {rule.rule.value} <br/>
 Enabled: {rule.rule.enabled ? "Yes" : "No"} <br/>
 Priority: {rule.rule.priority}
</p>
    <button onClick={() => deleteRule(rule.id)}>
      Delete
    </button>

<button onClick={() => updateRule(rule.id)}>
  Edit
</button>

  </div>
))}
    </div>
  );
}