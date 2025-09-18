<html>
    <body>
        <?php
            $size = (int)$_POST["size"];
            echo "<table border=1px>";
            

            for ($i = 0; $i < ($size + 1); $i++) {
                echo "<tr>";
                if ($i == 0) {
                    echo "<td></td>";
                    for ($j = 0; $j < $size; $j++) {
                        echo sprintf("<td>%u</td>", $j + 1);
                    }
                }
                else {
                    echo "<td>$i</td>";
                    for ($j = 0; $j < $size; $j++) {
                        $num = ($j +1) * $i;
                        echo "<td>$num</td>";
                    }
                }
                echo"</tr>";
            }
            echo "</table>";
        ?>
    </body>
</html>