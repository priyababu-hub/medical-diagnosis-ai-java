
import javax.swing.*;
import java.awt.*;

public class MedicalGUI extends JFrame {

    JCheckBox fever = new JCheckBox("Fever");
    JCheckBox cough = new JCheckBox("Cough");
    JCheckBox headache = new JCheckBox("Headache");
    JCheckBox fatigue = new JCheckBox("Fatigue");
    JCheckBox vomiting = new JCheckBox("Vomiting");

    JTextArea resultArea = new JTextArea(6, 30);

    DiseasePredictor predictor = new DiseasePredictor("data/medical_data.csv");

    public MedicalGUI() {
        setTitle("AI Medical Diagnosis System");
        setSize(420, 420);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JPanel panel = new JPanel();
        panel.setLayout(new GridLayout(0,1));

        panel.add(new JLabel("Select Symptoms:"));
        panel.add(fever);
        panel.add(cough);
        panel.add(headache);
        panel.add(fatigue);
        panel.add(vomiting);

        JButton predictBtn = new JButton("Predict Disease");
        panel.add(predictBtn);

        resultArea.setEditable(false);
        panel.add(new JScrollPane(resultArea));

        predictBtn.addActionListener(e -> predict());

        add(panel);
        setVisible(true);
    }

    private void predict() {
        int[] s = new int[] {
                fever.isSelected()?1:0,
                cough.isSelected()?1:0,
                headache.isSelected()?1:0,
                fatigue.isSelected()?1:0,
                vomiting.isSelected()?1:0
        };

        Prediction p = predictor.predict(s);

        resultArea.setText(
                "Disease: " + p.disease +
                "\nConfidence: " + String.format("%.2f", p.confidence*100) + "%" +
                "\nPrecaution: " + p.precaution
        );
    }
}
