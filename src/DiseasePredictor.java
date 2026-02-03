
import java.io.*;
import java.util.*;

public class DiseasePredictor {

    private List<int[]> features = new ArrayList<>();
    private List<String> labels = new ArrayList<>();
    private Map<String,String> precautions = new HashMap<>();

    public DiseasePredictor(String path) {
        loadData(path);
        loadPrecautions();
    }

    private void loadData(String path) {
        try(BufferedReader br = new BufferedReader(new FileReader(path))) {
            String line;
            br.readLine(); // skip header

            while((line = br.readLine()) != null) {
                String[] parts = line.split(",");
                int[] f = new int[5];

                for(int i=0;i<5;i++)
                    f[i] = Integer.parseInt(parts[i]);

                features.add(f);
                labels.add(parts[5]);
            }
        } catch(Exception e) {
            e.printStackTrace();
        }
    }

    private void loadPrecautions() {
        precautions.put("Flu", "Drink fluids and take rest");
        precautions.put("Cold", "Steam inhalation and warm water");
        precautions.put("Migraine", "Sleep and avoid bright light");
        precautions.put("Dengue", "Consult doctor immediately");
        precautions.put("Allergy", "Avoid dust and take antihistamine");
    }

    // Simple Naive Bayes
    public Prediction predict(int[] input) {

        Map<String,Integer> count = new HashMap<>();
        Map<String,Integer> match = new HashMap<>();

        for(int i=0;i<labels.size();i++) {
            String label = labels.get(i);
            count.put(label, count.getOrDefault(label,0)+1);

            int m=0;
            for(int j=0;j<input.length;j++)
                if(features.get(i)[j]==input[j]) m++;

            match.put(label, match.getOrDefault(label,0)+m);
        }

        String bestDisease = "";
        double bestScore = -1;

        for(String d : count.keySet()) {
            double score = (double)match.get(d) / (count.get(d)*5);
            if(score > bestScore) {
                bestScore = score;
                bestDisease = d;
            }
        }

        return new Prediction(bestDisease, bestScore,
                precautions.getOrDefault(bestDisease, "Consult doctor"));
    }
}
